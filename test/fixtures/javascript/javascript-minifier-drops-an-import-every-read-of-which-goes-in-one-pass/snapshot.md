## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,24|22,23]="a" ;[24,25] name[26,27] ([27,28] ([28,29] )[29,30] =>[31,33] {[34,35] ([36,37] name[37,38] ([38,39] )[39,40] ||[41,43] name[44,45] ([45,46] )[46,47] )[47,48] &&[49,51] false[52,57] &&[58,60] name[61,65] ([65,66] )[66,67] ;[67,68] }[69,70] )[70,71] ;[71,72] name[73,74] ([74,75] ([75,76] )[76,77] =>[78,80] {[81,82] if[83,85] ([86,87] name[87,88] ([88,89] )[89,90] &&[91,93] false[94,99] )[99,100] name[101,105] ([105,106] )[106,107] ;[107,108] }[109,110] )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ImportDeclaration[0,25]
    specifiers: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="mult"
      local: Identifier[9,13] name="mult"
    source: Literal[21,24] value="a" raw="\"a\""
  body[1]: ExpressionStatement[26,72]
    expression: CallExpression[26,71]
      callee: Identifier[26,27] name="f"
      arguments: ArrowFunctionExpression[28,70]
        body: BlockStatement[34,70]
          body: ExpressionStatement[36,68]
            expression: LogicalExpression[36,67] operator="&&"
              left: LogicalExpression[36,57] operator="&&"
                left: LogicalExpression[37,47] operator="||"
                  left: CallExpression[37,40]
                    callee: Identifier[37,38] name="x"
                  right: CallExpression[44,47]
                    callee: Identifier[44,45] name="x"
                right: Literal[52,57] value=false raw="false"
              right: CallExpression[61,67]
                callee: Identifier[61,65] name="mult"
  body[2]: ExpressionStatement[73,112]
    expression: CallExpression[73,111]
      callee: Identifier[73,74] name="f"
      arguments: ArrowFunctionExpression[75,110]
        body: BlockStatement[81,110]
          body: IfStatement[83,108]
            test: LogicalExpression[87,99] operator="&&"
              left: CallExpression[87,90]
                callee: Identifier[87,88] name="x"
              right: Literal[94,99] value=false raw="false"
            consequent: ExpressionStatement[101,108]
              expression: CallExpression[101,107]
                callee: Identifier[101,105] name="mult"
```

## prints {"mode":"beautify"}: code

```
import { mult } from "a";
f(
  () => {
    (x() || x()) && false && mult();
  }
);
f(
  () => {
    if (x() && false) mult();
  }
);
```

## prints {"mode":"minify"}: code

```
import{mult}from"a";f(()=>{(x()||x())&&false&&mult()});f(()=>{if(x()&&false)mult()});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
import"a";f(()=>{x()||x()}),f(()=>{x()});
```

## prints {"mode":"copy"}: code

```
import { mult } from "a";
f(() => { (x() || x()) && false && mult(); });
f(() => { if (x() && false) mult(); });

```
