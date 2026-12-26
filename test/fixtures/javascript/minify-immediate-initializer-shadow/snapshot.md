## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] ([11,12] function[12,20] name[21,26] ([26,27] )[27,28] {[29,30] name[32,37] =[38,39] function[40,48] ([49,50] )[50,51] {[52,53] }[53,54] ;[54,55] var[57,60] name[61,66] ;[66,67] }[68,69] )[69,70] ([70,71] )[71,72] ;[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="outer"
  body[1]: ExpressionStatement[11,73]
    expression: CallExpression[11,72]
      callee: FunctionExpression[12,69]
        id: Identifier[21,26] name="setup"
        body: BlockStatement[29,69]
          body[0]: ExpressionStatement[32,55]
            expression: AssignmentExpression[32,54] operator="="
              left: Identifier[32,37] name="outer"
              right: FunctionExpression[40,54]
                body: BlockStatement[52,54]
          body[1]: VariableDeclaration[57,67] kind="var"
            declarations: VariableDeclarator[61,66]
              id: Identifier[61,66] name="outer"
  body[2]: ExpressionStatement[74,93]
    expression: CallExpression[74,92]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments: Identifier[86,91] name="outer"
```

## prints {"mode":"beautify"}: code

```
var outer;
(
  function setup() {
    outer = function () {};
    var outer;
  }
)();
console.log(outer);
```

## prints {"mode":"minify"}: code

```
var outer;(function setup(){outer=function(){};var outer})();console.log(outer);
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
var outer;console.log(outer);
```

## prints {"mode":"copy"}: code

```
var outer;
(function setup() {
	outer = function () {};
	var outer;
})();
console.log(outer);

```
