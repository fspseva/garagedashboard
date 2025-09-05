"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RefreshCw, TrendingUp, DollarSign, Activity, Users } from "lucide-react"

// Collection mappings
const COLLECTIONS = {
  "0xcda69aa111eb386de9e2881e039e99bc43ac21f6951e3da9b71ae4450f67858d": "Mr. Jim",
  "0x33f6d2bf0762223229bc5b17cee8c1c0090be95dfd3ece5b63e8efb9e456ee21": "Bakteria",
  "0xf0b6e2320caccb9071e45b1150b4da6f5edf74e7375ac6c87084822a87832de2": "BearBros", 
  "0xb03ec5c6eeaf6d09ed6755e21dff896234c8f509b813f3ff17ef14a436fa8462": "Sangoro",
  "0x202b55f66b8bafaf3b4fdf0653f1a4320607781dbd368bb576bc09250dd7dbbe": "Koby",
  "0x0d34ec513cbaf7e15737120725cd3e235a8fd1716fa0eedc5da4a64c182e5a9f": "FuelMonkees",
  "0x3f3f87bb15c693784e90521c64bac855ce23d971356a6ccd57aa92e02e696432": "Executoors",
  "0x65aa85875bf92fb5b487ade154f88507d74b233ef901b4a172f4616b527a4784": "Fuel Dudes",
  "0x59b10bd361740618f12bba00f1083ef304a294b37ed7a8756c1b9cfc9b491b16": "Fuel BomBa",
  "0x45c964371490bdfc2610ca116853d22a9b6e0de1abb67f61b81ab9d291b0015c": "Fuel Pumps",
  "0xaa919d413a57cb6c577b2e172480cbe2f88df0e28203fed52249cabca6cee74a": "Fuel Pengus"
}

interface Collection {
  id: string
  name: string
  metrics?: {
    floorPrice?: number
    volume?: number
    sales?: string | number
  }
  description?: string
}

interface CollectionApiItem {
  id: string
  name: string
  metrics?: {
    floorPrice?: number
    volume?: number
    sales?: string | number
  }
  description?: string
}

interface MarketStats {
  totalVolume: number
  totalSales: number
  avgFloorPrice: number
  activeCollections: number
}

export default function Dashboard() {
  const [collections, setCollections] = useState<Collection[]>([])
  const [marketStats, setMarketStats] = useState<MarketStats>({
    totalVolume: 0,
    totalSales: 0,
    avgFloorPrice: 0,
    activeCollections: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  const fetchCollectionData = async (collectionId: string) => {
    try {
      const response = await fetch(`https://garage-api.bako.global/mainnet/collections/${collectionId}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      
      if (data.success && data.data) {
        return {
          id: collectionId,
          name: COLLECTIONS[collectionId as keyof typeof COLLECTIONS] || data.data.name || collectionId,
          metrics: data.data.metrics || {},
          description: data.data.description
        }
      }
      return null
    } catch (error) {
      console.error(`Error fetching data for ${COLLECTIONS[collectionId as keyof typeof COLLECTIONS]}:`, error)
      return null
    }
  }

  const loadAllCollections = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // First try to fetch all collections
      const collectionsResponse = await fetch('https://garage-api.bako.global/mainnet/collections?limit=50', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      })
      
      if (collectionsResponse.ok) {
        const collectionsData = await collectionsResponse.json()
        if (collectionsData.success && collectionsData.data?.items) {
          const knownCollections = collectionsData.data.items.filter((item: CollectionApiItem) => 
            COLLECTIONS[item.id as keyof typeof COLLECTIONS]
          )
          
          const processedCollections = knownCollections.map((item: CollectionApiItem) => ({
            id: item.id,
            name: COLLECTIONS[item.id as keyof typeof COLLECTIONS] || item.name,
            metrics: item.metrics || {},
            description: item.description
          }))
          
          setCollections(processedCollections)
          calculateStats(processedCollections)
        }
      } else {
        // Fallback: fetch individual collections
        const collectionPromises = Object.keys(COLLECTIONS).map(fetchCollectionData)
        const results = await Promise.all(collectionPromises)
        const validCollections = results.filter(Boolean) as Collection[]
        
        setCollections(validCollections)
        calculateStats(validCollections)
      }
      
    } catch (error) {
      console.error('Error loading collections:', error)
      setError('Failed to load collection data. This may be due to CORS restrictions on GitHub Pages.')
      
      // For GitHub Pages, try a more basic approach with known collection data
      const fallbackCollections = Object.keys(COLLECTIONS).map(id => ({
        id,
        name: COLLECTIONS[id as keyof typeof COLLECTIONS],
        metrics: { volume: 0, floorPrice: 0, sales: 0 },
        description: `${COLLECTIONS[id as keyof typeof COLLECTIONS]} NFT Collection`
      }))
      
      setCollections(fallbackCollections)
      calculateStats(fallbackCollections)
    } finally {
      setLoading(false)
      setLastUpdated(new Date().toLocaleString())
    }
  }

  const calculateStats = (collectionsData: Collection[]) => {
    const totalVolume = collectionsData.reduce((sum, col) => sum + (col.metrics?.volume || 0), 0)
    const totalSales = collectionsData.reduce((sum, col) => {
      const sales = typeof col.metrics?.sales === 'string' 
        ? parseInt(col.metrics.sales) || 0 
        : col.metrics?.sales || 0
      return sum + sales
    }, 0)
    
    const collectionsWithFloor = collectionsData.filter(col => (col.metrics?.floorPrice || 0) > 0)
    const avgFloorPrice = collectionsWithFloor.length > 0 
      ? collectionsWithFloor.reduce((sum, col) => sum + (col.metrics?.floorPrice || 0), 0) / collectionsWithFloor.length
      : 0
    
    const activeCollections = collectionsData.filter(col => (col.metrics?.volume || 0) > 0).length

    setMarketStats({
      totalVolume,
      totalSales,
      avgFloorPrice,
      activeCollections
    })
  }

  const handleRefresh = () => {
    loadAllCollections()
  }

  useEffect(() => {
    loadAllCollections()
    
    // Auto-refresh every 5 minutes
    const interval = setInterval(loadAllCollections, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [loadAllCollections])

  // Sort collections by volume for rankings
  const sortedByVolume = [...collections].sort((a, b) => (b.metrics?.volume || 0) - (a.metrics?.volume || 0))
  const sortedByFloor = [...collections]
    .filter(col => (col.metrics?.floorPrice || 0) > 0)
    .sort((a, b) => (b.metrics?.floorPrice || 0) - (a.metrics?.floorPrice || 0))
  const sortedBySales = [...collections]
    .sort((a, b) => {
      const aSales = typeof a.metrics?.sales === 'string' ? parseInt(a.metrics.sales) || 0 : a.metrics?.sales || 0
      const bSales = typeof b.metrics?.sales === 'string' ? parseInt(b.metrics.sales) || 0 : b.metrics?.sales || 0
      return bSales - aSales
    })

  return (
    <div className="min-h-screen garage-gradient">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">🏎️ Garage Analytics</h1>
            <p className="text-muted-foreground mt-2">Real-time insights into Fuel&apos;s premier NFT marketplace</p>
          </div>
          <Button onClick={handleRefresh} disabled={loading} className="gap-2 garage-hover">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert className="mb-6" variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="garage-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{marketStats.totalVolume.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">FUEL tokens</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="garage-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{marketStats.totalSales.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">transactions</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="garage-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Floor Price</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{marketStats.avgFloorPrice.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">FUEL tokens</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="garage-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Collections</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{marketStats.activeCollections}</div>
                  <p className="text-xs text-muted-foreground">with trading volume</p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Rankings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Top Volume */}
          <Card className="garage-card">
            <CardHeader>
              <CardTitle className="text-lg">🔥 Top Volume</CardTitle>
              <CardDescription>Collections by trading volume</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Skeleton className="h-4 w-4 rounded-full" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedByVolume.slice(0, 5).map((collection, index) => (
                    <div key={collection.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                          {index + 1}
                        </Badge>
                        <span className="text-sm font-medium">{collection.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {(collection.metrics?.volume || 0).toFixed(2)} FUEL
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Highest Floor */}
          <Card className="garage-card">
            <CardHeader>
              <CardTitle className="text-lg">💎 Highest Floor</CardTitle>
              <CardDescription>Premium collections</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Skeleton className="h-4 w-4 rounded-full" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedByFloor.slice(0, 5).map((collection, index) => (
                    <div key={collection.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                          {index + 1}
                        </Badge>
                        <span className="text-sm font-medium">{collection.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {(collection.metrics?.floorPrice || 0).toFixed(2)} FUEL
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Most Sales */}
          <Card className="garage-card">
            <CardHeader>
              <CardTitle className="text-lg">📈 Most Sales</CardTitle>
              <CardDescription>Highest transaction count</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Skeleton className="h-4 w-4 rounded-full" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedBySales.slice(0, 5).map((collection, index) => {
                    const sales = typeof collection.metrics?.sales === 'string' 
                      ? parseInt(collection.metrics.sales) || 0 
                      : collection.metrics?.sales || 0
                    return (
                      <div key={collection.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                            {index + 1}
                          </Badge>
                          <span className="text-sm font-medium">{collection.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {sales.toLocaleString()} sales
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Collection Table */}
        <Card className="garage-card">
          <CardHeader>
            <CardTitle>Collection Overview</CardTitle>
            <CardDescription>Complete collection metrics and performance data</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Collection</TableHead>
                    <TableHead className="text-right">Volume (FUEL)</TableHead>
                    <TableHead className="text-right">Floor Price (FUEL)</TableHead>
                    <TableHead className="text-right">Sales</TableHead>
                    <TableHead className="text-right">Market Share</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {collections.map((collection) => {
                    const sales = typeof collection.metrics?.sales === 'string' 
                      ? parseInt(collection.metrics.sales) || 0 
                      : collection.metrics?.sales || 0
                    const marketShare = marketStats.totalVolume > 0 
                      ? ((collection.metrics?.volume || 0) / marketStats.totalVolume * 100)
                      : 0
                    
                    return (
                      <TableRow key={collection.id}>
                        <TableCell className="font-medium">{collection.name}</TableCell>
                        <TableCell className="text-right">{(collection.metrics?.volume || 0).toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          {collection.metrics?.floorPrice ? collection.metrics.floorPrice.toFixed(2) : '-'}
                        </TableCell>
                        <TableCell className="text-right">{sales.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center space-x-2">
                            <Progress value={marketShare} className="w-16 h-2 garage-progress" />
                            <span className="text-xs text-muted-foreground min-w-0">
                              {marketShare.toFixed(1)}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          {lastUpdated && (
            <p>Last updated: {lastUpdated}</p>
          )}
          <p className="mt-2">
            Data sourced from Garage NFT Marketplace API • Auto-refreshes every 5 minutes
          </p>
        </div>
      </div>
    </div>
  )
}
