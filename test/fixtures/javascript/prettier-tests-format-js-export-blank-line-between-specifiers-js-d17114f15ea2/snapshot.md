## tokenizes: tokens

```
export[0,6] {[7,8] comment[11,15|13,15|11,13]// name[18,22] ,[22,23] comment[27,31|29,31|27,29]// name[34,38] ,[38,39] name[42,46] ,[46,47] }[48,49] name[50,54] string[55,60|56,59]="mod" ;[60,61] const[63,68] name[69,73] =[74,75] num[76,77] ;[77,78] const[79,84] name[85,89] =[90,91] num[92,93] ;[93,94] const[95,100] name[101,105] =[106,107] num[108,109] ;[109,110] export[112,118] {[119,120] comment[123,127|125,127|123,125]// name[130,134] ,[134,135] comment[139,143|141,143|139,141]// name[146,150] ,[150,151] name[154,158] ,[158,159] }[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: ExportNamedDeclaration[0,61]
    specifiers[0]: ExportSpecifier[18,22]
      local: Identifier[18,22] name="foo1"
      exported: Identifier[18,22] name="foo1"
    specifiers[1]: ExportSpecifier[34,38]
      local: Identifier[34,38] name="bar1"
      exported: Identifier[34,38] name="bar1"
    specifiers[2]: ExportSpecifier[42,46]
      local: Identifier[42,46] name="baz1"
      exported: Identifier[42,46] name="baz1"
    source: Literal[55,60] value="mod" raw="\"mod\""
  body[1]: VariableDeclaration[63,78] kind="const"
    declarations: VariableDeclarator[69,77]
      id: Identifier[69,73] name="foo2"
      init: Literal[76,77] value=1 raw="1"
  body[2]: VariableDeclaration[79,94] kind="const"
    declarations: VariableDeclarator[85,93]
      id: Identifier[85,89] name="bar2"
      init: Literal[92,93] value=1 raw="1"
  body[3]: VariableDeclaration[95,110] kind="const"
    declarations: VariableDeclarator[101,109]
      id: Identifier[101,105] name="baz2"
      init: Literal[108,109] value=1 raw="1"
  body[4]: ExportNamedDeclaration[112,162]
    specifiers[0]: ExportSpecifier[130,134]
      local: Identifier[130,134] name="foo2"
      exported: Identifier[130,134] name="foo2"
    specifiers[1]: ExportSpecifier[146,150]
      local: Identifier[146,150] name="bar2"
      exported: Identifier[146,150] name="bar2"
    specifiers[2]: ExportSpecifier[154,158]
      local: Identifier[154,158] name="baz2"
      exported: Identifier[154,158] name="baz2"
```

## prints {"mode":"beautify"}: code

```
export { foo1, bar1, baz1 } from "mod";

const foo2 = 1;
const bar2 = 1;
const baz2 = 1;

export { foo2, bar2, baz2 };
```

## prints {"mode":"minify"}: code

```
export{foo1,bar1,baz1}from"mod";const foo2=1;const bar2=1;const baz2=1;export{foo2,bar2,baz2};
```

## prints {"mode":"copy"}: code

```
export {
  // a
  foo1,

  // b
  bar1,
  baz1,
} from "mod";

const foo2 = 1;
const bar2 = 1;
const baz2 = 1;

export {
  // a
  foo2,

  // b
  bar2,
  baz2,
};

```
