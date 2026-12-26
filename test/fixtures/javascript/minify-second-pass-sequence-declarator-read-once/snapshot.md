## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,23] =[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] name[32,39] .[39,40] name[40,43] ([43,44] name[44,45] )[45,46] ;[46,47] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] name[66,73] .[73,74] name[74,77] ([77,78] string[78,87|79,86]="REQUIRE" )[87,88] ;[88,89] return[92,98] num[99,100] ;[100,101] }[103,104] }[105,106] )[106,107] ([107,108] )[108,109] ;[109,110] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body: ExpressionStatement[0,110]
    expression: CallExpression[0,109]
      callee: FunctionExpression[1,106]
        body: BlockStatement[13,106]
          body[0]: VariableDeclaration[16,30] kind="const"
            declarations: VariableDeclarator[22,29]
              id: Identifier[22,23] name="r"
              init: CallExpression[26,29]
                callee: Identifier[26,27] name="f"
          body[1]: ExpressionStatement[32,47]
            expression: CallExpression[32,46]
              callee: MemberExpression[32,43]
                object: Identifier[32,39] name="console"
                property: Identifier[40,43] name="log"
              arguments: Identifier[44,45] name="r"
          body[2]: FunctionDeclaration[49,104]
            id: Identifier[58,59] name="f"
            body: BlockStatement[62,104]
              body[0]: ExpressionStatement[66,89]
                expression: CallExpression[66,88]
                  callee: MemberExpression[66,77]
                    object: Identifier[66,73] name="console"
                    property: Identifier[74,77] name="log"
                  arguments: Literal[78,87] value="REQUIRE" raw="\"REQUIRE\""
              body[1]: ReturnStatement[92,101]
                argument: Literal[99,100] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const r = f();
    console.log(r);
    function f() {
      console.log("REQUIRE");
      return 1;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const r=f();console.log(r);function f(){console.log("REQUIRE");return 1}})();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
console.log((console.log("REQUIRE"),1));
```

## prints {"mode":"copy"}: code

```
(function () {
	const r = f();
	console.log(r);
	function f() {
		console.log("REQUIRE");
		return 1;
	}
})();

```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
console.log((console.log("REQUIRE"),1));
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 console.log( <- 3:1 console
1:12 ( <- 2:11
1:13 console.log( <- 5:2 console
1:25 "REQUIRE"), <- 5:14
1:36 1)); <- 6:9
```
