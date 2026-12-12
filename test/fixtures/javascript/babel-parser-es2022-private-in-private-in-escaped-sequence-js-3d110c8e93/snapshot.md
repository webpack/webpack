## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,21|15,21]="a" =[22,23] num[24,25] ;[25,26] name[29,33] ([33,34] )[34,35] {[36,37] privateId[42,49|43,49]="a" in[50,52] {[53,54] }[54,55] ;[55,56] }[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ClassDeclaration[0,62]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,62]
      body[0]: PropertyDefinition[14,26]
        key: PrivateIdentifier[14,21] name="a"
        value: Literal[24,25] value=1 raw="1"
      body[1]: MethodDefinition[29,60] kind="method"
        key: Identifier[29,33] name="test"
        value: FunctionExpression[33,60]
          body: BlockStatement[36,60]
            body: ExpressionStatement[42,56]
              expression: BinaryExpression[42,55] operator="in"
                left: PrivateIdentifier[42,49] name="a"
                right: ObjectExpression[53,55]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  #a=1;
  test() {
    #a in {};
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{#a=1;test(){#a in{}}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  #\u{61} = 1;
  test() {
    #\u{61} in {};
  }
}

```
