## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,18] import[19,25] ([25,26] string[26,39|27,38]="./data.json" ,[39,40] {[41,42] name[43,49] :[49,50] {[51,52] name[53,57] :[57,58] string[59,65|60,64]="json" }[66,67] }[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: Identifier[6,10] name="data"
      init: AwaitExpression[13,70]
        argument: ImportExpression[19,70]
          source: Literal[26,39] value="./data.json" raw="'./data.json'"
          options: ObjectExpression[41,69]
            properties: Property[43,67] kind="init"
              key: Identifier[43,49] name="assert"
              value: ObjectExpression[51,67]
                properties: Property[53,65] kind="init"
                  key: Identifier[53,57] name="type"
                  value: Literal[59,65] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
const data = await import("./data.json", { assert: { type: "json" } });
```

## prints {"mode":"minify"}: code

```
const data=await import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020}: code

```
await import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"copy"}: code

```
const data = await import('./data.json', { assert: { type: 'json' } });

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"format":{"quoteStyle":1}}: code

```
await import('./data.json',{assert:{type:'json'}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"format":{"quoteStyle":2}}: code

```
await import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"format":{"quoteStyle":3}}: code

```
await import('./data.json',{assert:{type:'json'}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"format":{"templateLiteral":false}}: code

```
await import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"format":{"semicolons":false}}: code

```
await import("./data.json",{assert:{type:"json"}})

```
