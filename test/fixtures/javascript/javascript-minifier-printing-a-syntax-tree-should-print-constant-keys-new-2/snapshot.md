## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] {[15,16] [[16,17] string[17,20|18,19]="a" ][20,21] :[21,22] num[22,23] }[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: Identifier[13,14] name="o"
        init: ObjectExpression[15,24]
          properties: Property[16,23] computed kind="init"
            key: Literal[17,20] value="a" raw="\"a\""
            value: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const o = { ["a"]: 1 };
```

## prints {"mode":"minify"}: code

```
export const o={["a"]:1};
```

## prints {"mode":"minify","compress":{"computed_props":false},"mangle":{},"module":true}: code

```
export const o={["a"]:1};
```

## prints {"mode":"copy"}: code

```
export const o={["a"]:1};
```
