## tokenizes: tokens

```
name[0,3] ([3,4] num[4,5] )[5,6] ;[6,7] comment[8,28|10,28|8,10]// const[29,34] name[35,42] =[43,44] num[45,46] ;[46,47] name[48,51] ([51,52] string[52,56|53,55]="//" )[56,57] ;[57,58] comment[59,63|61,63|59,61]// const[64,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,84] ([84,85] name[85,92] ,[92,93] name[94,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,3] name="use"
      arguments: Literal[4,5] value=1 raw="1"
  body[1]: VariableDeclaration[29,47] kind="const"
    declarations: VariableDeclarator[35,46]
      id: Identifier[35,42] name="removed"
      init: Literal[45,46] value=1 raw="1"
  body[2]: ExpressionStatement[48,58]
    expression: CallExpression[48,57]
      callee: Identifier[48,51] name="use"
      arguments: Literal[52,56] value="//" raw="\"//\""
  body[3]: VariableDeclaration[64,80] kind="const"
    declarations: VariableDeclarator[70,79]
      id: Identifier[70,75] name="other"
      init: Literal[78,79] value=2 raw="2"
  body[4]: ExpressionStatement[81,101]
    expression: CallExpression[81,100]
      callee: Identifier[81,84] name="use"
      arguments[0]: Identifier[85,92] name="removed"
      arguments[1]: Identifier[94,99] name="other"
```

## prints {"mode":"beautify"}: code

```
use(1);
const removed = 1;
use("//");
const other = 2;
use(removed, other);
```

## prints {"mode":"minify"}: code

```
use(1);const removed=1;use("//");const other=2;use(removed,other);
```

## prints {"mode":"copy"}: code

```
use(1); // a comment's quote
const removed = 1;
use("//"); // b
const other = 2;
use(removed, other);

```
