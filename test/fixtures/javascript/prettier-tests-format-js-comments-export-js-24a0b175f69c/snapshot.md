## tokenizes: tokens

```
export[0,6] comment[7,16|9,16|7,9]// {[17,18] }[18,19] export[21,27] comment[28,41|30,39|28,30]/* {[42,43] }[43,44] ;[44,45] const[47,52] name[53,56] =[57,58] string[59,61|60,60]="" export[62,68] {[69,70] name[73,76] comment[77,87|79,87|77,79]// }[88,89] const[91,96] name[97,100] =[101,102] string[103,105|104,104]="" export[106,112] {[113,114] comment[117,127|119,127|117,119]// name[130,133] }[134,135] const[137,142] name[143,147] =[148,149] string[150,152|151,151]="" const[153,158] name[159,163] =[164,165] string[166,168|167,167]="" export[169,175] {[176,177] name[180,184] ,[184,185] comment[186,196|188,196|186,188]// name[199,203] ,[203,204] comment[205,215|207,215|205,207]// }[216,217] const[219,224] name[225,230] =[231,232] string[233,235|234,234]="" const[236,241] name[242,247] =[248,249] string[250,252|251,251]="" export[253,259] {[260,261] name[264,269] ,[269,270] name[274,279] name[280,282] comment[284,294|286,294|284,286]// name[298,301] ,[301,302] }[303,304] name[305,309] string[310,315|311,314]="foo" const[317,322] name[323,329] =[330,331] string[332,334|333,333]="" const[335,340] name[341,347] =[348,349] string[350,352|351,351]="" export[353,359] {[360,361] name[364,370] ,[370,371] name[375,381] name[382,384] comment[386,396|388,396|386,388]// name[400,404] ,[404,405] }[406,407] end=408
```

## parses: tree

```
Program[0,408] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
  body[1]: ExportNamedDeclaration[21,45]
  body[2]: VariableDeclaration[47,61] kind="const"
    declarations: VariableDeclarator[53,61]
      id: Identifier[53,56] name="foo"
      init: Literal[59,61] raw="''"
  body[3]: ExportNamedDeclaration[62,89]
    specifiers: ExportSpecifier[73,76]
      local: Identifier[73,76] name="foo"
      exported: Identifier[73,76] name="foo"
  body[4]: VariableDeclaration[91,105] kind="const"
    declarations: VariableDeclarator[97,105]
      id: Identifier[97,100] name="bar"
      init: Literal[103,105] raw="''"
  body[5]: ExportNamedDeclaration[106,135]
    specifiers: ExportSpecifier[130,133]
      local: Identifier[130,133] name="bar"
      exported: Identifier[130,133] name="bar"
  body[6]: VariableDeclaration[137,152] kind="const"
    declarations: VariableDeclarator[143,152]
      id: Identifier[143,147] name="fooo"
      init: Literal[150,152] raw="''"
  body[7]: VariableDeclaration[153,168] kind="const"
    declarations: VariableDeclarator[159,168]
      id: Identifier[159,163] name="barr"
      init: Literal[166,168] raw="''"
  body[8]: ExportNamedDeclaration[169,217]
    specifiers[0]: ExportSpecifier[180,184]
      local: Identifier[180,184] name="fooo"
      exported: Identifier[180,184] name="fooo"
    specifiers[1]: ExportSpecifier[199,203]
      local: Identifier[199,203] name="barr"
      exported: Identifier[199,203] name="barr"
  body[9]: VariableDeclaration[219,235] kind="const"
    declarations: VariableDeclarator[225,235]
      id: Identifier[225,230] name="foooo"
      init: Literal[233,235] raw="''"
  body[10]: VariableDeclaration[236,252] kind="const"
    declarations: VariableDeclarator[242,252]
      id: Identifier[242,247] name="barrr"
      init: Literal[250,252] raw="''"
  body[11]: ExportNamedDeclaration[253,315]
    specifiers[0]: ExportSpecifier[264,269]
      local: Identifier[264,269] name="foooo"
      exported: Identifier[264,269] name="foooo"
    specifiers[1]: ExportSpecifier[274,301]
      local: Identifier[274,279] name="barrr"
      exported: Identifier[298,301] name="baz"
    source: Literal[310,315] value="foo" raw="'foo'"
  body[12]: VariableDeclaration[317,334] kind="const"
    declarations: VariableDeclarator[323,334]
      id: Identifier[323,329] name="fooooo"
      init: Literal[332,334] raw="''"
  body[13]: VariableDeclaration[335,352] kind="const"
    declarations: VariableDeclarator[341,352]
      id: Identifier[341,347] name="barrrr"
      init: Literal[350,352] raw="''"
  body[14]: ExportNamedDeclaration[353,407]
    specifiers[0]: ExportSpecifier[364,370]
      local: Identifier[364,370] name="fooooo"
      exported: Identifier[364,370] name="fooooo"
    specifiers[1]: ExportSpecifier[375,404]
      local: Identifier[375,381] name="barrrr"
      exported: Identifier[400,404] name="bazz"
```

## prints {"mode":"beautify"}: code

```
export {};

export {};

const foo = "";
export { foo };

const bar = "";
export { bar };

const fooo = "";
const barr = "";
export { fooo, barr };

const foooo = "";
const barrr = "";
export { foooo, barrr as baz } from "foo";

const fooooo = "";
const barrrr = "";
export { fooooo, barrrr as bazz };
```

## prints {"mode":"minify"}: code

```
export{};export{};const foo="";export{foo};const bar="";export{bar};const fooo="";const barr="";export{fooo,barr};const foooo="";const barrr="";export{foooo,barrr as baz}from"foo";const fooooo="";const barrrr="";export{fooooo,barrrr as bazz};
```

## prints {"mode":"copy"}: code

```
export //comment
{}

export /* comment */ {};

const foo = ''
export {
  foo // comment
}

const bar = ''
export {
  // comment
  bar
}

const fooo = ''
const barr = ''
export {
  fooo, // comment
  barr, // comment
}

const foooo = ''
const barrr = ''
export {
  foooo,

  barrr as  // comment
		 baz,
} from 'foo'

const fooooo = ''
const barrrr = ''
export {
  fooooo,

  barrrr as  // comment
		 bazz,
}

```
