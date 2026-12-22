## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ?[16,17] class[17,22] {[22,23] }[23,24] :[24,25] null[25,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExportDefaultDeclaration[0,29]
    declaration: ConditionalExpression[15,29]
      test: Literal[15,16] value=1 raw="1"
      consequent: ClassExpression[17,24]
        body: ClassBody[22,24]
      alternate: Literal[25,29] raw="null"
```

## prints {"mode":"beautify"}: code

```
export default 1 ? class {} : null;
```

## prints {"mode":"minify"}: code

```
export default 1?class{}:null;
```

## prints {"mode":"copy"}: code

```
export default 1?class{}:null
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export default class{}
```
