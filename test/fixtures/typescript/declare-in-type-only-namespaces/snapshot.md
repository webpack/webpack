## blanks: code

```
;                
                           
                                       
                   
  
                           
                                   
                 
                     
  
                   
                           
  
 
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,286] sourceType="module"
  body[0]: TSModuleDeclaration[0,268] kind="namespace"
    id: Identifier[10,15] name="Outer"
    body: TSModuleBlock[16,268]
      body[0]: TSModuleDeclaration[19,45] declare kind="namespace"
        id: Identifier[37,42] name="Empty"
        body: TSModuleBlock[43,45]
      body[1]: ExportNamedDeclaration[47,108] exportKind="type"
        declaration: TSModuleDeclaration[54,108] declare kind="namespace"
          id: TSQualifiedName[72,83]
            left: Identifier[72,78] name="Dotted"
            right: Identifier[79,83] name="Name"
          body: TSModuleBlock[84,108]
            body: TSTypeAliasDeclaration[88,105]
              id: Identifier[93,95] name="Id"
              typeAnnotation: TSStringKeyword[98,104]
      body[2]: TSInterfaceDeclaration[110,136] declare
        id: Identifier[128,133] name="Shape"
        body: TSInterfaceBody[134,136]
      body[3]: ExportNamedDeclaration[138,172] exportKind="type"
        declaration: TSTypeAliasDeclaration[145,172] declare
          id: Identifier[158,162] name="Name"
          typeAnnotation: TSStringKeyword[165,171]
      body[4]: TSModuleDeclaration[174,215] declare global kind="global"
        id: Identifier[182,188] name="global"
        body: TSModuleBlock[189,215]
          body: TSInterfaceDeclaration[193,212]
            id: Identifier[203,209] name="Window"
            body: TSInterfaceBody[210,212]
      body[5]: TSModuleDeclaration[217,266] kind="namespace"
        id: Identifier[227,233] name="Nested"
        body: TSModuleBlock[234,266]
          body: TSModuleDeclaration[238,263] declare kind="namespace"
            id: Identifier[256,260] name="Deep"
            body: TSModuleBlock[261,263]
  body[1]: VariableDeclaration[269,285] kind="const"
    declarations: VariableDeclarator[275,284]
      id: Identifier[275,280] name="after"
      init: Literal[283,284] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Outer {
  declare namespace Empty {}
  export declare namespace Dotted.Name {
    type Id = string;
  }
  declare interface Shape {}
  export declare type Name = string;
  declare global {
    interface Window {}
  }
  namespace Nested {
    declare namespace Deep {}
  }
}
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Outer{declare namespace Empty{}export declare namespace Dotted.Name{type Id=string}declare interface Shape{}export declare type Name=string;declare global{interface Window{}}namespace Nested{declare namespace Deep{}}}const after=1;
```

## tokenizes: tokens

```
;[0,1] const[269,274] name[275,280] =[281,282] num[283,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body: VariableDeclaration[269,285] kind="const"
    declarations: VariableDeclarator[275,284]
      id: Identifier[275,280] name="after"
      init: Literal[283,284] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                
                           
                                       
                   
  
                           
                                   
                 
                     
  
                   
                           
  
 
const after = 1;

```
