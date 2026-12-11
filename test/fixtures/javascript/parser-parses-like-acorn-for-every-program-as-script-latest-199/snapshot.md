## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ;[11,12] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body[0]: PropertyDefinition[10,12]
        key: Identifier[10,11] name="a"
      body[1]: MethodDefinition[13,19] kind="method"
        key: Identifier[13,14] name="b"
        value: FunctionExpression[14,19]
          body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
class A {
  a;
  b() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a;b(){}}
```

## prints {"mode":"copy"}: code

```
class A { a; b() {} }
```
