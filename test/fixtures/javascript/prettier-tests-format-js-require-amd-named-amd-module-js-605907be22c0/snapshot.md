## tokenizes: tokens

```
name[0,6] ([6,7] string[7,18|8,17]="foo/title" ,[18,19] [[24,25] string[25,34|26,33]="my/cart" ,[34,35] string[36,50|37,49]="my/inventory" ][50,51] ,[51,52] function[57,65] ([65,66] name[66,70] ,[70,71] name[72,81] )[81,82] {[83,84] comment[93,127|95,127|93,95]// }[131,132] )[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body: ExpressionStatement[0,134]
    expression: CallExpression[0,134]
      callee: Identifier[0,6] name="define"
      arguments[0]: Literal[7,18] value="foo/title" raw="\"foo/title\""
      arguments[1]: ArrayExpression[24,51]
        elements[0]: Literal[25,34] value="my/cart" raw="\"my/cart\""
        elements[1]: Literal[36,50] value="my/inventory" raw="\"my/inventory\""
      arguments[2]: FunctionExpression[57,132]
        params[0]: Identifier[66,70] name="cart"
        params[1]: Identifier[72,81] name="inventory"
        body: BlockStatement[83,132]
```

## prints {"mode":"beautify"}: code

```
define("foo/title", ["my/cart", "my/inventory"], function (cart, inventory) {});
```

## prints {"mode":"minify"}: code

```
define("foo/title",["my/cart","my/inventory"],function(cart,inventory){});
```

## prints {"mode":"copy"}: code

```
define("foo/title",
    ["my/cart", "my/inventory"],
    function(cart, inventory) {
        //Define foo/title object in here.
   }
)

```
