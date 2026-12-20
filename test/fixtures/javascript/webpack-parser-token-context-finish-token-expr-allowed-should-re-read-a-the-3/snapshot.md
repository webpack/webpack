## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] class[19,24] name[25,26] {[27,28] }[28,29] _=[30,32] name[32,33] /[33,34] name[34,35] ;[35,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,40]
      body: StaticBlock[10,38]
        body[0]: ClassDeclaration[19,29]
          id: Identifier[25,26] name="B"
          body: ClassBody[27,29]
        body[1]: ExpressionStatement[30,36]
          expression: Literal[30,35] raw="/=a/g"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    class B {}
    /=a/g;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{class B{}/=a/g}}
```

## prints {"mode":"copy"}: code

```
class A { static { class B {} /=a/g; } }
```
