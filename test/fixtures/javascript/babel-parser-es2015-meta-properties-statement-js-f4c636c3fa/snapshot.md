## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[17,20] .[20,21] name[21,27] ;[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="A"
    body: BlockStatement[13,30]
      body: ExpressionStatement[17,28]
        expression: MetaProperty[17,27]
          meta: Identifier[17,20] name="new"
          property: Identifier[21,27] name="target"
```

## prints {"mode":"beautify"}: code

```
function A() {
  new.target;
}
```

## prints {"mode":"minify"}: code

```
function A(){new.target}
```

## prints {"mode":"copy"}: code

```
function A() {
  new.target;
}

```
