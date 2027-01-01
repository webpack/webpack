## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] name[21,22] )[22,23] {[23,24] function[25,33] name[34,39] ([39,40] )[40,41] {[41,42] return[42,48] name[49,54] }[54,55] const[56,61] name[62,67] =[68,69] num[70,71] ;[71,72] name[73,74] ([74,75] name[75,80] )[80,81] ;[81,82] return[83,89] [[90,91] name[91,96] ([96,97] )[97,98] ,[98,99] name[100,105] *[105,106] num[106,107] ,[107,108] name[109,114] ][114,115] }[116,117] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body: ExportNamedDeclaration[0,117]
    declaration: FunctionDeclaration[7,117]
      id: Identifier[16,20] name="late"
      params: Identifier[21,22] name="g"
      body: BlockStatement[23,117]
        body[0]: FunctionDeclaration[25,55]
          id: Identifier[34,39] name="first"
          body: BlockStatement[41,55]
            body: ReturnStatement[42,54]
              argument: Identifier[49,54] name="limit"
        body[1]: VariableDeclaration[56,72] kind="const"
          declarations: VariableDeclarator[62,71]
            id: Identifier[62,67] name="limit"
            init: Literal[70,71] value=3 raw="3"
        body[2]: ExpressionStatement[73,82]
          expression: CallExpression[73,81]
            callee: Identifier[73,74] name="g"
            arguments: Identifier[75,80] name="first"
        body[3]: ReturnStatement[83,115]
          argument: ArrayExpression[90,115]
            elements[0]: CallExpression[91,98]
              callee: Identifier[91,96] name="first"
            elements[1]: BinaryExpression[100,107] operator="*"
              left: Identifier[100,105] name="limit"
              right: Literal[106,107] value=2 raw="2"
            elements[2]: Identifier[109,114] name="limit"
```

## prints {"mode":"beautify"}: code

```
export function late(g) {
  function first() {
    return limit;
  }
  const limit = 3;
  g(first);
  return [first(), limit * 2, limit];
}
```

## prints {"mode":"minify"}: code

```
export function late(g){function first(){return limit}const limit=3;g(first);return[first(),limit*2,limit]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function late(t){function l(){return r}let r=3;return t(l),[l(),6,r]}
```

## prints {"mode":"copy"}: code

```
export function late(g){ function first(){return limit} const limit = 3; g(first); return [first(), limit*2, limit] }
```
