## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] name[16,17] ;[17,18] in[21,23] name[26,27] name[31,32] =[33,34] name[35,36] ;[36,37] instanceof[40,50] ([50,51] )[51,52] {[52,53] }[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ClassDeclaration[0,56]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,56]
      body[0]: PropertyDefinition[12,18]
        key: Identifier[12,13] name="a"
        value: Identifier[16,17] name="b"
      body[1]: PropertyDefinition[21,23]
        key: Identifier[21,23] name="in"
      body[2]: PropertyDefinition[26,27]
        key: Identifier[26,27] name="c"
      body[3]: PropertyDefinition[31,37]
        key: Identifier[31,32] name="a"
        value: Identifier[35,36] name="b"
      body[4]: MethodDefinition[40,54] kind="method"
        key: Identifier[40,50] name="instanceof"
        value: FunctionExpression[50,54]
          body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
class A {
  a=b;
  in;
  c;
  a=b;
  instanceof() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a=b;in;c;a=b;instanceof(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  a = b;
  in
  c

  a = b;
  instanceof(){}
}

```
