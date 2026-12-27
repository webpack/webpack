## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,28] =[29,30] null[31,35] ;[35,36] name[38,45] .[45,46] name[46,49] ([49,50] string[50,60|51,59]="optional" ,[60,61] name[62,68] ?.[68,70] ([70,71] )[71,72] ==/!=/===/!==[73,76] null[77,81] )[81,82] ;[82,83] }[84,85] )[85,86] ([86,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: FunctionExpression[1,85]
        body: BlockStatement[13,85]
          body[0]: VariableDeclaration[16,36] kind="const"
            declarations: VariableDeclarator[22,35]
              id: Identifier[22,28] name="absent"
              init: Literal[31,35] raw="null"
          body[1]: ExpressionStatement[38,83]
            expression: CallExpression[38,82]
              callee: MemberExpression[38,49]
                object: Identifier[38,45] name="console"
                property: Identifier[46,49] name="log"
              arguments[0]: Literal[50,60] value="optional" raw="\"optional\""
              arguments[1]: BinaryExpression[62,81] operator="==="
                left: ChainExpression[62,72]
                  expression: CallExpression[62,72] optional
                    callee: Identifier[62,68] name="absent"
                right: Literal[77,81] raw="null"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const absent = null;
    console.log("optional", absent?.() === null);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const absent=null;console.log("optional",absent?.()===null)})();
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020}: code

```
console.log(`optional`,!1);
```

## prints {"mode":"copy"}: code

```
(function () {
	const absent = null;
	console.log("optional", absent?.() === null);
})();

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"comparisons"}}: code

```
console.log("optional",!1);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"comparisons"}}: check

```
{"profiles":40,"actualScript":20,"actualModule":20,"recovered":true}
```
