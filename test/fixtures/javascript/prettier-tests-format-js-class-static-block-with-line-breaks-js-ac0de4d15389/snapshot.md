## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] {[23,24] num[30,31] +/-[32,33] num[34,35] ;[35,36] }[39,40] }[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ClassDeclaration[0,42]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,42]
      body: StaticBlock[14,40]
        body: ExpressionStatement[30,36]
          expression: BinaryExpression[30,35] operator="+"
            left: Literal[30,31] value=1 raw="1"
            right: Literal[34,35] value=1 raw="1"
  body[1]: EmptyStatement[42,43]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static {
    1 + 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static{1+1}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static
  {
     1 + 1;
  }
};

```
