## tokenizes: tokens

```
import[0,6] ([6,7] string[7,21|8,20]="./styles.css" ,[21,22] {[23,24] with[25,29] :[29,30] {[31,32] name[33,37] :[37,38] string[39,43|40,42]="cs" +/-[44,45] string[46,49|47,48]="s" }[50,51] }[52,53] )[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: ImportExpression[0,54]
      source: Literal[7,21] value="./styles.css" raw="'./styles.css'"
      options: ObjectExpression[23,53]
        properties: Property[25,51] kind="init"
          key: Identifier[25,29] name="with"
          value: ObjectExpression[31,51]
            properties: Property[33,49] kind="init"
              key: Identifier[33,37] name="type"
              value: BinaryExpression[39,49] operator="+"
                left: Literal[39,43] value="cs" raw="'cs'"
                right: Literal[46,49] value="s" raw="'s'"
```

## prints {"mode":"beautify"}: code

```
import("./styles.css", { with: { type: "cs" + "s" } });
```

## prints {"mode":"minify"}: code

```
import("./styles.css",{with:{type:"cs"+"s"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
import("./styles.css",{with:{type:`css`}});
```

## prints {"mode":"copy"}: code

```
import('./styles.css', { with: { type: 'cs' + 's' } })

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":1}}: code

```
import('./styles.css',{with:{type:'css'}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":2}}: code

```
import("./styles.css",{with:{type:"css"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":3}}: code

```
import('./styles.css',{with:{type:"css"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"templateLiteral":false}}: code

```
import("./styles.css",{with:{type:"css"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"semicolons":false}}: code

```
import("./styles.css",{with:{type:"css"}})

```
