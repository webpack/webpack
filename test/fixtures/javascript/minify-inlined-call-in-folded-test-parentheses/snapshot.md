## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] const[11,16] name[17,18] =[19,20] ([21,22] )[22,23] =>[24,26] {[27,28] name[30,31] ++/--[31,33] ;[33,34] return[36,42] num[43,44] ;[44,45] }[46,47] ;[47,48] export[49,55] const[56,61] name[62,63] =[64,65] [[66,67] name[67,68] ([68,69] ([69,70] name[70,71] ([71,72] )[72,73] ||[74,76] true[77,81] )[81,82] ?[83,84] num[85,86] :[87,88] num[89,90] )[90,91] ,[91,92] name[93,94] ][94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: VariableDeclaration[11,48] kind="const"
    declarations: VariableDeclarator[17,47]
      id: Identifier[17,18] name="b"
      init: ArrowFunctionExpression[21,47]
        body: BlockStatement[27,47]
          body[0]: ExpressionStatement[30,34]
            expression: UpdateExpression[30,33] operator="++"
              argument: Identifier[30,31] name="c"
          body[1]: ReturnStatement[36,45]
            argument: Literal[43,44] value=0 raw="0"
  body[2]: ExportNamedDeclaration[49,96]
    declaration: VariableDeclaration[56,96] kind="const"
      declarations: VariableDeclarator[62,95]
        id: Identifier[62,63] name="r"
        init: ArrayExpression[66,95]
          elements[0]: CallExpression[67,91]
            callee: Identifier[67,68] name="f"
            arguments: ConditionalExpression[69,90]
              test: LogicalExpression[70,81] operator="||"
                left: CallExpression[70,73]
                  callee: Identifier[70,71] name="b"
                right: Literal[77,81] value=true raw="true"
              consequent: Literal[85,86] value=1 raw="1"
              alternate: Literal[89,90] value=2 raw="2"
          elements[1]: Identifier[93,94] name="c"
```

## prints {"mode":"beautify"}: code

```
let c = 0;
const b =
  () => {
    c++;
    return 0;
  };
export const r = [f(b() || true ? 1 : 2), c];
```

## prints {"mode":"minify"}: code

```
let c=0;const b=()=>{c++;return 0};export const r=[f(b()||true?1:2),c];
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let c=0;export const r=[f((c++,1)),c];
```

## prints {"mode":"copy"}: code

```
let c = 0;
const b = () => {
	c++;
	return 0;
};
export const r = [f((b() || true) ? 1 : 2), c];

```
