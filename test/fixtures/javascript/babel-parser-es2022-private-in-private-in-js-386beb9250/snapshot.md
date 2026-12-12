## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" =[17,18] num[19,20] ;[20,21] name[24,28] ([28,29] )[29,30] {[31,32] privateId[37,39|38,39]="x" in[40,42] {[43,44] }[44,45] ;[45,46] }[49,50] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ClassDeclaration[0,52]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,52]
      body[0]: PropertyDefinition[14,21]
        key: PrivateIdentifier[14,16] name="x"
        value: Literal[19,20] value=1 raw="1"
      body[1]: MethodDefinition[24,50] kind="method"
        key: Identifier[24,28] name="test"
        value: FunctionExpression[28,50]
          body: BlockStatement[31,50]
            body: ExpressionStatement[37,46]
              expression: BinaryExpression[37,45] operator="in"
                left: PrivateIdentifier[37,39] name="x"
                right: ObjectExpression[43,45]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  #x=1;
  test() {
    #x in {};
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{#x=1;test(){#x in{}}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  #x = 1;
  test() {
    #x in {};
  }
}

```
