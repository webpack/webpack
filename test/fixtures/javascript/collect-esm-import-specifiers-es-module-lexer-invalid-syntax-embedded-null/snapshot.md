## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="a" ;[10,11] const[12,17] name[18,19] =[20,21] string[22,25|23,24]="\u0000" +/-[26,27] string[28,31|29,30]="\u0000" ;[31,32] comment[33,40|35,38|33,35]/* comment[41,45|43,45|41,43]// const[46,51] name[52,53] =[54,55] `[56,57] template[57,58] ${[58,60] num[60,61] }[61,62] template[62,63] `[63,64] ;[64,65] import[66,72] string[73,76|74,75]="b" ;[76,77] import[78,84] ([84,85] string[85,88|86,87]="c" )[88,89] ;[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ImportDeclaration[0,11]
    source: Literal[7,10] value="a" raw="'a'"
  body[1]: VariableDeclaration[12,32] kind="const"
    declarations: VariableDeclarator[18,31]
      id: Identifier[18,19] name="s"
      init: BinaryExpression[22,31] operator="+"
        left: Literal[22,25] value="\u0000" raw="\"\u0000\""
        right: Literal[28,31] value="\u0000" raw="'\u0000'"
  body[2]: VariableDeclaration[46,65] kind="const"
    declarations: VariableDeclarator[52,64]
      id: Identifier[52,53] name="t"
      init: TemplateLiteral[56,64]
        quasis[0]: TemplateElement[57,58] value={"raw":"\u0000","cooked":"\u0000"}
        quasis[1]: TemplateElement[62,63] value={"raw":"\u0000","cooked":"\u0000"} tail
        expressions: Literal[60,61] value=1 raw="1"
  body[3]: ImportDeclaration[66,77]
    source: Literal[73,76] value="b" raw="'b'"
  body[4]: ExpressionStatement[78,90]
    expression: ImportExpression[78,89]
      source: Literal[85,88] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
import "a";
const s = "\\0" + "\\0";
const t = `\u0000${1}\u0000`;
import "b";
import("c");
```

## prints {"mode":"minify"}: code

```
import"a";const s="\0"+"\0";const t=`\0${1}\0`;import"b";import("c");
```

## prints {"mode":"copy"}: code

```
import 'a';
const s = "\u0000" + '\u0000';
/* \u0000 */ // \u0000
const t = `\u0000${1}\u0000`;
import 'b';
import('c');
```
