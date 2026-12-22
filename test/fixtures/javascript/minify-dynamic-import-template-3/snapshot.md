## tokenizes: tokens

```
import[0,6] ([6,7] string[7,20|8,19]="./data.json" ,[20,21] {[22,23] name[24,30] :[30,31] {[32,33] name[34,38] :[38,39] string[40,44|41,43]="js" +/-[45,46] string[47,51|48,50]="on" }[52,53] }[54,55] )[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: ImportExpression[0,56]
      source: Literal[7,20] value="./data.json" raw="'./data.json'"
      options: ObjectExpression[22,55]
        properties: Property[24,53] kind="init"
          key: Identifier[24,30] name="assert"
          value: ObjectExpression[32,53]
            properties: Property[34,51] kind="init"
              key: Identifier[34,38] name="type"
              value: BinaryExpression[40,51] operator="+"
                left: Literal[40,44] value="js" raw="'js'"
                right: Literal[47,51] value="on" raw="'on'"
```

## prints {"mode":"beautify"}: code

```
import("./data.json", { assert: { type: "js" + "on" } });
```

## prints {"mode":"minify"}: code

```
import("./data.json",{assert:{type:"js"+"on"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
import("./data.json",{assert:{type:`json`}});
```

## prints {"mode":"copy"}: code

```
import('./data.json', { assert: { type: 'js' + 'on' } })

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":1}}: code

```
import('./data.json',{assert:{type:'json'}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":2}}: code

```
import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"quoteStyle":3}}: code

```
import('./data.json',{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"templateLiteral":false}}: code

```
import("./data.json",{assert:{type:"json"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"format":{"semicolons":false}}: code

```
import("./data.json",{assert:{type:"json"}})

```
