## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] class[18,23] name[24,25] {[26,27] name[32,35] =[36,37] function[38,46] name[47,48] ([48,49] )[49,50] {[51,52] name[53,62] }[63,64] ;[64,65] }[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,71]
      body: ClassDeclaration[18,69]
        id: Identifier[24,25] name="A"
        body: ClassBody[26,69]
          body: PropertyDefinition[32,65]
            key: Identifier[32,35] name="foo"
            value: FunctionExpression[38,64]
              id: Identifier[47,48] name="f"
              body: BlockStatement[51,64]
                body: ExpressionStatement[53,62]
                  expression: Identifier[53,62] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function fn() {
  class A {
    foo=function f() {
      arguments;
    };
  }
}
```

## prints {"mode":"minify"}: code

```
function fn(){class A{foo=function f(){arguments}}}
```

## prints {"mode":"copy"}: code

```
function fn() {
  class A {
    foo = function f() { arguments };
  }
}
```
