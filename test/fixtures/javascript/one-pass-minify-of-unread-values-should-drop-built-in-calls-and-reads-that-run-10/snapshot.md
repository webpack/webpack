## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[39,42|40,41]="y" ,[42,43] {[43,44] name[44,47] :[47,48] name[48,49] }[49,50] )[50,51] ;[51,52] name[52,58] .[58,59] name[59,68] .[68,69] name[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: CallExpression[0,51]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Object"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[39,42] value="y" raw="\"y\""
      arguments[2]: ObjectExpression[43,50]
        properties: Property[44,49] kind="init"
          key: Identifier[44,47] name="get"
          value: Identifier[48,49] name="f"
  body[1]: ExpressionStatement[52,70]
    expression: MemberExpression[52,70]
      object: MemberExpression[52,68]
        object: Identifier[52,58] name="Object"
        property: Identifier[59,68] name="prototype"
      property: Identifier[69,70] name="y"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(Object.prototype, "y", { get: f });
Object.prototype.y;
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Object.prototype,"y",{get:f});Object.prototype.y;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.defineProperty(Object.prototype,"y",{get:f}),Object.prototype.y;
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Object.prototype,"y",{get:f});Object.prototype.y
```
