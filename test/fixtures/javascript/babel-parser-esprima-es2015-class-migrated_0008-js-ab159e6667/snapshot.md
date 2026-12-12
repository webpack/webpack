## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[9,10] name[10,11] ([11,12] )[12,13] {[13,14] }[14,15] ;[15,16] name[16,17] ([17,18] )[18,19] {[19,20] }[20,21] ;[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,23]
      body[0]: MethodDefinition[10,15] kind="method"
        key: Identifier[10,11] name="a"
        value: FunctionExpression[11,15]
          body: BlockStatement[13,15]
      body[1]: MethodDefinition[16,21] kind="method"
        key: Identifier[16,17] name="b"
        value: FunctionExpression[17,21]
          body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {}
  b() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a(){}b(){}}
```

## prints {"mode":"copy"}: code

```
class A {;a(){};b(){};}

```
