## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,118|76,118|74,76]// function[119,127] name[128,129] ([129,130] name[130,131] )[131,132] {[133,134] function[136,144] name[145,146] ([146,147] )[147,148] {[149,150] return[153,159] name[160,161] ;[161,162] }[164,165] for[167,170] ([171,172] ;[172,173] ;[173,174] )[174,175] name[176,177] ([177,178] )[178,179] ;[179,180] name[182,183] ([183,184] )[184,185] ;[185,186] }[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body: FunctionDeclaration[119,188]
    id: Identifier[128,129] name="f"
    params: Identifier[130,131] name="a"
    body: BlockStatement[133,188]
      body[0]: FunctionDeclaration[136,165]
        id: Identifier[145,146] name="k"
        body: BlockStatement[149,165]
          body: ReturnStatement[153,162]
            argument: Identifier[160,161] name="a"
      body[1]: ForStatement[167,180]
        body: ExpressionStatement[176,180]
          expression: CallExpression[176,179]
            callee: Identifier[176,177] name="k"
      body[2]: ExpressionStatement[182,186]
        expression: CallExpression[182,185]
          callee: Identifier[182,183] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  function k() {
    return a;
  }
  for (;;) k();
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){function k(){return a}for(;;)k();g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a){for(;;);g()}
```

## prints {"mode":"copy"}: code

```
// An inlined call to an unread pure value prints nothing, so a loop body
// that held it becomes the empty statement.
function f(a) {
	function k() {
		return a;
	}
	for (;;) k();
	g();
}

```
