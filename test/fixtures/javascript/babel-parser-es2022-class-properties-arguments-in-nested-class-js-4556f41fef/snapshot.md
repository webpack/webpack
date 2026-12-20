## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] class[18,23] name[24,25] {[26,27] name[32,35] =[36,37] class[38,43] name[44,45] {[46,47] name[48,51] ([51,52] )[52,53] {[54,55] name[56,65] }[66,67] }[68,69] ;[69,70] }[73,74] }[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: FunctionDeclaration[0,76]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,76]
      body: ClassDeclaration[18,74]
        id: Identifier[24,25] name="A"
        body: ClassBody[26,74]
          body: PropertyDefinition[32,70]
            key: Identifier[32,35] name="foo"
            value: ClassExpression[38,69]
              id: Identifier[44,45] name="B"
              body: ClassBody[46,69]
                body: MethodDefinition[48,67] kind="method"
                  key: Identifier[48,51] name="bar"
                  value: FunctionExpression[51,67]
                    body: BlockStatement[54,67]
                      body: ExpressionStatement[56,65]
                        expression: Identifier[56,65] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function fn() {
  class A {
    foo=class B {
      bar() {
        arguments;
      }
    };
  }
}
```

## prints {"mode":"minify"}: code

```
function fn(){class A{foo=class B{bar(){arguments}}}}
```

## prints {"mode":"copy"}: code

```
function fn() {
  class A {
    foo = class B { bar() { arguments } };
  }
}

```
