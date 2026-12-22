## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] function[19,27] name[28,29] ([29,30] )[30,31] {[31,32] }[32,33] name[34,35] ([35,36] )[36,37] ;[37,38] }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,42]
      body: StaticBlock[10,40]
        body[0]: FunctionDeclaration[19,33]
          id: Identifier[28,29] name="f"
          body: BlockStatement[31,33]
        body[1]: ExpressionStatement[34,38]
          expression: CallExpression[34,37]
            callee: Identifier[34,35] name="f"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    function f() {}
    f();
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{function f(){}f()}}
```

## prints {"mode":"copy"}: code

```
class C { static { function f(){} f(); } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
        f [28,29] <- 34#3
        #4 function FunctionDeclaration@19
          arguments
```
