## tokenizes: tokens

```
const[0,5] {[6,7] comment[10,28|12,28|10,12]// name[31,34] =[35,36] num[47,48] ,[48,49] }[50,51] =[52,53] name[54,57] const[59,64] {[65,66] name[69,70] ,[70,71] comment[74,92|76,92|74,76]// name[95,99] =[100,101] num[112,113] ,[113,114] }[115,116] =[117,118] name[119,122] comment[124,138|126,136|124,126]/* const[139,144] {[145,146] comment[149,167|151,167|149,151]// name[170,174] =[175,176] num[187,188] ,[188,189] comment[198,208|200,208|198,200]// }[209,210] =[211,212] name[213,216] const[218,223] {[224,225] comment[228,246|230,246|228,230]// name[249,253] =[254,255] num[266,267] ,[267,268] comment[277,290|279,288|277,279]/* }[291,292] =[293,294] name[295,298] const[300,305] {[306,307] comment[310,328|312,328|310,312]// name[331,335] =[336,337] comment[348,361|350,359|348,350]/* num[371,372] ,[372,373] }[374,375] =[376,377] name[378,381] comment[383,400|385,398|383,385]/* const[401,406] {[407,408] comment[411,429|413,429|411,413]// ...[432,435] name[435,439] }[440,441] =[442,443] name[444,447] comment[449,458|451,458|449,451]// const[459,464] {[465,466] name[469,472] :[472,473] {[474,475] comment[478,496|480,496|478,480]// name[499,503] =[504,505] [[506,507] num[507,508] ,[508,509] num[510,511] ,[511,512] num[516,517] ][517,518] }[519,520] ,[520,521] comment[524,542|526,542|524,526]// name[545,549] =[550,551] num[563,564] ,[564,565] }[566,567] =[568,569] name[570,573] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: VariableDeclaration[0,57] kind="const"
    declarations: VariableDeclarator[6,57]
      id: ObjectPattern[6,51]
        properties: Property[31,48] shorthand kind="init"
          key: Identifier[31,34] name="bar"
          value: AssignmentPattern[31,48]
            left: Identifier[31,34] name="bar"
            right: Literal[47,48] value=1 raw="1"
      init: Identifier[54,57] name="foo"
  body[1]: VariableDeclaration[59,122] kind="const"
    declarations: VariableDeclarator[65,122]
      id: ObjectPattern[65,116]
        properties[0]: Property[69,70] shorthand kind="init"
          key: Identifier[69,70] name="_"
          value: Identifier[69,70] name="_"
        properties[1]: Property[95,113] shorthand kind="init"
          key: Identifier[95,99] name="bar2"
          value: AssignmentPattern[95,113]
            left: Identifier[95,99] name="bar2"
            right: Literal[112,113] value=1 raw="1"
      init: Identifier[119,122] name="foo"
  body[2]: VariableDeclaration[139,216] kind="const"
    declarations: VariableDeclarator[145,216]
      id: ObjectPattern[145,210]
        properties: Property[170,188] shorthand kind="init"
          key: Identifier[170,174] name="bar3"
          value: AssignmentPattern[170,188]
            left: Identifier[170,174] name="bar3"
            right: Literal[187,188] value=1 raw="1"
      init: Identifier[213,216] name="foo"
  body[3]: VariableDeclaration[218,298] kind="const"
    declarations: VariableDeclarator[224,298]
      id: ObjectPattern[224,292]
        properties: Property[249,267] shorthand kind="init"
          key: Identifier[249,253] name="bar4"
          value: AssignmentPattern[249,267]
            left: Identifier[249,253] name="bar4"
            right: Literal[266,267] value=1 raw="1"
      init: Identifier[295,298] name="foo"
  body[4]: VariableDeclaration[300,381] kind="const"
    declarations: VariableDeclarator[306,381]
      id: ObjectPattern[306,375]
        properties: Property[331,372] shorthand kind="init"
          key: Identifier[331,335] name="bar5"
          value: AssignmentPattern[331,372]
            left: Identifier[331,335] name="bar5"
            right: Literal[371,372] value=1 raw="1"
      init: Identifier[378,381] name="foo"
  body[5]: VariableDeclaration[401,447] kind="const"
    declarations: VariableDeclarator[407,447]
      id: ObjectPattern[407,441]
        properties: RestElement[432,439]
          argument: Identifier[435,439] name="bar6"
      init: Identifier[444,447] name="foo"
  body[6]: VariableDeclaration[459,573] kind="const"
    declarations: VariableDeclarator[465,573]
      id: ObjectPattern[465,567]
        properties[0]: Property[469,520] kind="init"
          key: Identifier[469,472] name="baz"
          value: ObjectPattern[474,520]
            properties: Property[499,518] shorthand kind="init"
              key: Identifier[499,503] name="foo2"
              value: AssignmentPattern[499,518]
                left: Identifier[499,503] name="foo2"
                right: ArrayExpression[506,518]
                  elements[0]: Literal[507,508] value=1 raw="1"
                  elements[1]: Literal[510,511] value=2 raw="2"
                  elements[2]: Literal[516,517] value=3 raw="3"
        properties[1]: Property[545,564] shorthand kind="init"
          key: Identifier[545,549] name="bar7"
          value: AssignmentPattern[545,564]
            left: Identifier[545,549] name="bar7"
            right: Literal[563,564] value=1 raw="1"
      init: Identifier[570,573] name="foo"
```

## prints {"mode":"beautify"}: code

```
const { bar = 1 } = foo;

const { _, bar2 = 1 } = foo;
const { bar3 = 1 } = foo;

const { bar4 = 1 } = foo;

const { bar5 = 1 } = foo;
const { ...bar6 } = foo;
const { baz: { foo2 = [1, 2, 3] }, bar7 = 1 } = foo;
```

## prints {"mode":"minify"}: code

```
const{bar=1}=foo;const{_,bar2=1}=foo;const{bar3=1}=foo;const{bar4=1}=foo;const{bar5=1}=foo;const{...bar6}=foo;const{baz:{foo2=[1,2,3]},bar7=1}=foo;
```

## prints {"mode":"copy"}: code

```
const {
  // prettier-ignore
  bar =           1,
} = foo

const {
  _,
  // prettier-ignore
  bar2 =           1,
} = foo

/* comments */
const {
  // prettier-ignore
  bar3 =           1,         // comment
} = foo

const {
  // prettier-ignore
  bar4 =           1,         /* comment */
} = foo

const {
  // prettier-ignore
  bar5 =           /* comment */          1,
} = foo

/* RestElement */
const {
  // prettier-ignore
  ...bar6
} = foo

// Nested
const {
  baz: {
  // prettier-ignore
  foo2 = [1, 2,    3]
},
  // prettier-ignore
  bar7 =            1,
} = foo

```
