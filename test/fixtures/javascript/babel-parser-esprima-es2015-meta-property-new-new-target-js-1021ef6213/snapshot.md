## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[19,22] new[23,26] .[26,27] name[27,33] ;[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,36]
      body: ExpressionStatement[19,34]
        expression: NewExpression[19,33]
          callee: MetaProperty[23,33]
            meta: Identifier[23,26] name="new"
            property: Identifier[27,33] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  new new.target();
}
```

## prints {"mode":"minify"}: code

```
function f(){new new.target}
```

## prints {"mode":"copy"}: code

```
function f() {
    new new.target;
}

```
