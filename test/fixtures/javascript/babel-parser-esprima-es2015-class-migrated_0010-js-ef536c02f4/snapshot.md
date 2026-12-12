## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,12] name[13,14] ([14,15] )[15,16] {[16,17] }[17,18] name[19,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] }[28,29] ;[29,30] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body[0]: MethodDefinition[9,18] kind="get"
        key: Identifier[13,14] name="a"
        value: FunctionExpression[14,18]
          body: BlockStatement[16,18]
      body[1]: MethodDefinition[19,29] kind="set"
        key: Identifier[23,24] name="b"
        value: FunctionExpression[24,29]
          params: Identifier[25,26] name="c"
          body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
class A {
  get a() {}
  set b(c) {}
}
```

## prints {"mode":"minify"}: code

```
class A{get a(){}set b(c){}}
```

## prints {"mode":"copy"}: code

```
class A {get a(){} set b(c){};}

```
