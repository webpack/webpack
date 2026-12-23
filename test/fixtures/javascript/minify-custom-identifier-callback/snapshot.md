## tokenizes: tokens

```
export[0,6] function[7,15] name[16,22] ([22,23] name[23,28] )[28,29] {[29,30] return[30,36] name[37,42] *[42,43] name[43,48] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExportNamedDeclaration[0,49]
    declaration: FunctionDeclaration[7,49]
      id: Identifier[16,22] name="square"
      params: Identifier[23,28] name="value"
      body: BlockStatement[29,49]
        body: ReturnStatement[30,48]
          argument: BinaryExpression[37,48] operator="*"
            left: Identifier[37,42] name="value"
            right: Identifier[43,48] name="value"
```

## prints {"mode":"beautify"}: code

```
export function square(value) {
  return value * value;
}
```

## prints {"mode":"minify"}: code

```
export function square(value){return value*value}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"module":true,"ecma":2020}: code

```
export function square(value){return value*value}
```

## prints {"mode":"copy"}: code

```
export function square(value){return value*value}

```
