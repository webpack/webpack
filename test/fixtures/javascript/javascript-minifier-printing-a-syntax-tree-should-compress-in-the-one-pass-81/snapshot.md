## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] function[21,29] name[30,31] ([31,32] )[32,33] {[33,34] return[34,40] num[41,42] /[42,43] num[43,44] }[44,45] return[45,51] name[52,53] /[53,54] name[54,55] ([55,56] )[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExportNamedDeclaration[0,58]
    declaration: FunctionDeclaration[7,58]
      id: Identifier[16,17] name="h"
      params: Identifier[18,19] name="e"
      body: BlockStatement[20,58]
        body[0]: FunctionDeclaration[21,45]
          id: Identifier[30,31] name="M"
          body: BlockStatement[33,45]
            body: ReturnStatement[34,44]
              argument: BinaryExpression[41,44] operator="/"
                left: Literal[41,42] value=1 raw="1"
                right: Literal[43,44] value=3 raw="3"
        body[1]: ReturnStatement[45,57]
          argument: BinaryExpression[52,57] operator="/"
            left: Identifier[52,53] name="e"
            right: CallExpression[54,57]
              callee: Identifier[54,55] name="M"
```

## prints {"mode":"beautify"}: code

```
export function h(e) {
  function M() {
    return 1 / 3;
  }
  return e / M();
}
```

## prints {"mode":"minify"}: code

```
export function h(e){function M(){return 1/3}return e/M()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export function h(n){return n/(1/3)}
```

## prints {"mode":"copy"}: code

```
export function h(e){function M(){return 1/3}return e/M()}
```
