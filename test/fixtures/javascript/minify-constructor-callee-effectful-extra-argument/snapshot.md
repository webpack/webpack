## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] new[26,29] ([29,30] name[30,32] ([32,33] function[33,41] name[42,43] ([43,44] )[44,45] {[45,46] this[46,50] .[50,51] name[51,52] =[52,53] num[53,54] }[54,55] ,[55,56] name[56,59] ([59,60] string[60,67|61,66]="extra" )[67,68] )[68,69] )[69,70] ([70,71] )[71,72] .[72,73] name[73,74] )[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,76]
    expression: CallExpression[14,75]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: MemberExpression[26,74]
        object: NewExpression[26,72]
          callee: CallExpression[30,69]
            callee: Identifier[30,32] name="id"
            arguments[0]: FunctionExpression[33,55]
              id: Identifier[42,43] name="C"
              body: BlockStatement[45,55]
                body: ExpressionStatement[46,54]
                  expression: AssignmentExpression[46,54] operator="="
                    left: MemberExpression[46,52]
                      object: ThisExpression[46,50]
                      property: Identifier[51,52] name="x"
                    right: Literal[53,54] value=2 raw="2"
            arguments[1]: CallExpression[56,68]
              callee: Identifier[56,59] name="log"
              arguments: Literal[60,67] value="extra" raw="\"extra\""
        property: Identifier[73,74] name="x"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(
  (
    new (
      id(
        function C() {
          this.x = 2;
        },
        log("extra")
      )
    )()
  ).x
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log((new(id(function C(){this.x=2},log("extra")))).x);
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
console.log((new((x=>x)(function(){this.x=2},log(`extra`)))).x);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(new(id(function C(){this.x=2},log("extra")))().x);

```
