## tokenizes: tokens

```
const[0,5] {[6,7] name[8,14] }[15,16] =[17,18] name[19,24] import[25,31] ([31,32] string[32,44|33,43]="my-library" ,[44,45] {[46,47] name[48,55] :[55,56] [[57,58] string[58,66|59,65]="format" ][66,67] }[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: ObjectPattern[6,16]
        properties: Property[8,14] shorthand kind="init"
          key: Identifier[8,14] name="format"
          value: Identifier[8,14] name="format"
      init: AwaitExpression[19,70]
        argument: ImportExpression[25,70]
          source: Literal[32,44] value="my-library" raw="\"my-library\""
          options: ObjectExpression[46,69]
            properties: Property[48,67] kind="init"
              key: Identifier[48,55] name="exports"
              value: ArrayExpression[57,67]
                elements: Literal[58,66] value="format" raw="\"format\""
```

## prints {"mode":"beautify"}: code

```
const { format } = await import("my-library", { exports: ["format"] });
```

## prints {"mode":"minify"}: code

```
const{format}=await import("my-library",{exports:["format"]});
```

## prints {"mode":"copy"}: code

```
const { format } = await import("my-library", { exports: ["format"] });

```
