## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] function[10,18] name[19,25] ([25,26] )[26,27] {[28,29] return[32,38] string[39,47|40,46]="mapped" ;[47,48] }[50,51] name[53,60] .[60,61] name[61,64] ([64,65] name[65,71] ([71,72] )[72,73] )[73,74] ;[74,75] }[76,77] )[77,78] ([78,79] )[79,80] ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: ArrowFunctionExpression[1,77]
        body: BlockStatement[7,77]
          body[0]: FunctionDeclaration[10,51]
            id: Identifier[19,25] name="mapped"
            body: BlockStatement[28,51]
              body: ReturnStatement[32,48]
                argument: Literal[39,47] value="mapped" raw="\"mapped\""
          body[1]: ExpressionStatement[53,75]
            expression: CallExpression[53,74]
              callee: MemberExpression[53,64]
                object: Identifier[53,60] name="console"
                property: Identifier[61,64] name="log"
              arguments: CallExpression[65,73]
                callee: Identifier[65,71] name="mapped"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function mapped() {
      return "mapped";
    }
    console.log(mapped());
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function mapped(){return"mapped"}console.log(mapped())})();
```

## prints {"mode":"copy"}: code

```
(() => {
	function mapped() {
		return "mapped";
	}
	console.log(mapped());
})();

```

## prints {"mode":"minify","mangle":false}: code

```
console.log("mapped");
```
