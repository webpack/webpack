## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] string[14,19|15,18]="ABC" :[19,20] string[21,103|22,102]="12345678901234567890123456789012345678901234567890123456789012345678901234567890" }[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: VariableDeclaration[0,106] kind="const"
    declarations: VariableDeclarator[6,105]
      id: Identifier[6,7] name="x"
      init: ObjectExpression[10,105]
        properties: Property[14,103] kind="init"
          key: Literal[14,19] value="ABC" raw="\"ABC\""
          value: Literal[21,103] value="12345678901234567890123456789012345678901234567890123456789012345678901234567890" raw="\"12345678901234567890123456789012345678901234567890123456789012345678901234567890\""
```

## prints {"mode":"beautify"}: code

```
const x =
  {
    ABC: "12345678901234567890123456789012345678901234567890123456789012345678901234567890"
  };
```

## prints {"mode":"minify"}: code

```
const x={ABC:"12345678901234567890123456789012345678901234567890123456789012345678901234567890"};
```
