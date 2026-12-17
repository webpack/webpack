## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] function[17,25] ([25,26] )[26,27] {[27,28] return[28,34] name[35,36] }[36,37] )[37,38] ([38,39] )[39,40] {[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,7] name="C"
    superClass: CallExpression[16,40]
      callee: FunctionExpression[17,37]
        body: BlockStatement[27,37]
          body: ReturnStatement[28,36]
            argument: Identifier[35,36] name="B"
    body: ClassBody[40,42]
```

## prints {"mode":"beautify"}: code

```
class C extends(
  function () {
    return B;
  }()
){}
```

## prints {"mode":"minify"}: code

```
class C extends(function(){return B}()){}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
class C extends B{}
```

## prints {"mode":"copy"}: code

```
class C extends (function(){return B})(){}
```
