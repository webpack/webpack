## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[19,22] .[22,23] name[23,29] ([29,30] )[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,34]
      body: ExpressionStatement[19,32]
        expression: CallExpression[19,31]
          callee: MetaProperty[19,29]
            meta: Identifier[19,22] name="new"
            property: Identifier[23,29] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  new.target();
}
```

## prints {"mode":"minify"}: code

```
function f(){new.target()}
```

## prints {"mode":"copy"}: code

```
function f() {
    new.target();
}

```
