## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] function[10,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] /[28,29] num[29,31] /[31,32] name[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,33] operator="/"
        left: BinaryExpression[10,31] operator="/"
          left: FunctionExpression[10,27]
            id: Identifier[19,22] name="foo"
            body: BlockStatement[25,27]
          right: Literal[29,31] value=42 raw="42"
        right: Identifier[32,33] name="i"
```

## prints {"mode":"beautify"}: code

```
const x = function foo() {} / 42 / i;
```

## prints {"mode":"minify"}: code

```
const x=function foo(){}/42/i;
```

## prints {"mode":"copy"}: code

```
const x = function foo() {} /42/i

```
