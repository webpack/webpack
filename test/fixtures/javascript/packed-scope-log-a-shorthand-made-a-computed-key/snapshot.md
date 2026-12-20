## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] num[18,19] ;[19,20] export[21,27] const[28,33] name[34,35] =[36,37] {[38,39] name[40,49] }[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,15] name="__proto__"
      init: Literal[18,19] value=1 raw="1"
  body[1]: ExportNamedDeclaration[21,52]
    declaration: VariableDeclaration[28,52] kind="const"
      declarations: VariableDeclarator[34,51]
        id: Identifier[34,35] name="o"
        init: ObjectExpression[38,51]
          properties: Property[40,49] shorthand kind="init"
            key: Identifier[40,49] name="__proto__"
            value: Identifier[40,49] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
const __proto__ = 1;
export const o = { ["__proto__"]: __proto__ };
```

## prints {"mode":"minify"}: code

```
const __proto__=1;export const o={["__proto__"]:__proto__};
```

## prints {"mode":"copy"}: code

```
const __proto__ = 1;
export const o = { __proto__ };

```
