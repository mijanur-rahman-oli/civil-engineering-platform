import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Image } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default async function MediaPage() {
  const media = await db.media.findMany({ orderBy: { createdAt: "desc" }, take: 50 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Media Library</h1>
          <p className="text-muted-foreground text-sm">{media.length} files</p>
        </div>
        <Button><Upload className="mr-2 h-4 w-4" />Upload Files</Button>
      </div>

      {media.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {media.map((file) => (
            <Card key={file.id} className="overflow-hidden border-border/50 hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <div className="aspect-square bg-muted flex items-center justify-center">
                  {file.type === "IMAGE" ? (
                    <Image className="h-8 w-8 text-muted-foreground" />
                  ) : (
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
                <div className="p-2">
                  <div className="text-xs font-medium truncate">{file.originalName}</div>
                  <div className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(file.createdAt), { addSuffix: true })}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed rounded-xl">
          <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No files uploaded yet</h3>
          <p className="text-muted-foreground text-sm mb-4">Upload images, documents, and CAD files for your projects.</p>
          <Button>Upload Files</Button>
        </div>
      )}
    </div>
  );
}
