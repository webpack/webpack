## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] class[15,20] name[21,24] {[25,26] }[26,27] name[28,29] ([29,30] name[30,33] ,[33,34] name[35,38] )[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,41]
      body[0]: ClassDeclaration[15,27]
        id: Identifier[21,24] name="Foo"
        body: ClassBody[25,27]
      body[1]: ExpressionStatement[28,39]
        expression: CallExpression[28,39]
          callee: Identifier[28,29] name="g"
          arguments[0]: Identifier[30,33] name="Foo"
          arguments[1]: Identifier[35,38] name="Foo"
```

## prints {"mode":"beautify"}: code

```
function f() {
  class Foo {}
  g(Foo, Foo);
}
```

## prints {"mode":"minify"}: code

```
function f(){class Foo{}g(Foo,Foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){class o{}g(o,o)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keepClassnames":true}: code

```
function f(){class Foo{}g(Foo,Foo)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_classnames":true}: code

```
function f(){class Foo{}g(Foo,Foo)}
```

## prints {"mode":"copy"}: code

```
function f() { class Foo {} g(Foo, Foo) }
```
