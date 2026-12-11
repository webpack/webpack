## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" =[17,18] num[19,20] ;[20,21] name[24,28] ([28,29] )[29,30] {[31,32] class[37,42] name[43,44] extends[45,52] ([53,54] privateId[54,56|55,56]="x" in[57,59] {[60,61] }[61,62] )[62,63] {[64,65] }[65,66] ;[66,67] }[70,71] }[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ClassDeclaration[0,73]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,73]
      body[0]: PropertyDefinition[14,21]
        key: PrivateIdentifier[14,16] name="x"
        value: Literal[19,20] value=1 raw="1"
      body[1]: MethodDefinition[24,71] kind="method"
        key: Identifier[24,28] name="test"
        value: FunctionExpression[28,71]
          body: BlockStatement[31,71]
            body[0]: ClassDeclaration[37,66]
              id: Identifier[43,44] name="X"
              superClass: BinaryExpression[54,62] operator="in"
                left: PrivateIdentifier[54,56] name="x"
                right: ObjectExpression[60,62]
              body: ClassBody[64,66]
            body[1]: EmptyStatement[66,67]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  #x=1;
  test() {
    class X extends(#x in {}){}
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{#x=1;test(){class X extends(#x in{}){}}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  #x = 1;
  test() {
    class X extends (#x in {}) {};
  }
}

```
