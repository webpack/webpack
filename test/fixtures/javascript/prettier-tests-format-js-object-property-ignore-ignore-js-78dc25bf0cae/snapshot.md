## tokenizes: tokens

```
name[0,3] =[4,5] {[6,7] comment[10,28|12,28|10,12]// name[31,34] :[34,35] num[47,48] ,[48,49] }[50,51] name[53,56] =[57,58] {[59,60] name[63,64] :[64,65] string[66,68|67,67]="" ,[68,69] comment[72,90|74,90|72,74]// name[93,96] :[96,97] num[109,110] ,[110,111] }[112,113] comment[115,129|117,127|115,117]/* name[130,133] =[134,135] {[136,137] name[140,141] :[141,142] string[143,145|144,144]="" ,[145,146] comment[149,167|151,167|149,151]// name[170,173] :[173,174] num[186,187] ,[187,188] comment[197,207|199,207|197,199]// }[208,209] name[211,214] =[215,216] {[217,218] name[221,222] :[222,223] string[224,226|225,225]="" ,[226,227] comment[230,248|232,248|230,232]// name[251,254] :[254,255] num[267,268] ,[268,269] comment[278,291|280,289|278,280]/* }[292,293] name[295,298] =[299,300] {[301,302] name[305,306] :[306,307] string[308,310|309,309]="" ,[310,311] comment[314,332|316,332|314,316]// name[335,338] :[338,339] comment[351,364|353,362|351,353]/* num[374,375] ,[375,376] }[377,378] comment[380,399|382,397|380,382]/* name[400,403] =[404,405] {[406,407] name[410,411] :[411,412] string[413,415|414,414]="" ,[415,416] comment[419,437|421,437|419,421]// ...[440,443] name[443,446] ,[446,447] }[448,449] comment[451,460|453,460|451,453]// name[461,464] =[465,466] {[467,468] name[471,474] :[474,475] {[476,477] comment[480,498|482,498|480,482]// name[501,504] :[504,505] [[506,507] num[507,508] ,[508,509] num[510,511] ,[511,512] num[516,517] ][517,518] }[519,520] ,[520,521] comment[524,542|526,542|524,526]// name[545,548] :[548,549] num[561,562] ,[562,563] }[564,565] end=566
```

## parses: tree

```
Program[0,566] sourceType="module"
  body[0]: ExpressionStatement[0,51]
    expression: AssignmentExpression[0,51] operator="="
      left: Identifier[0,3] name="foo"
      right: ObjectExpression[6,51]
        properties: Property[31,48] kind="init"
          key: Identifier[31,34] name="bar"
          value: Literal[47,48] value=1 raw="1"
  body[1]: ExpressionStatement[53,113]
    expression: AssignmentExpression[53,113] operator="="
      left: Identifier[53,56] name="foo"
      right: ObjectExpression[59,113]
        properties[0]: Property[63,68] kind="init"
          key: Identifier[63,64] name="_"
          value: Literal[66,68] raw="''"
        properties[1]: Property[93,110] kind="init"
          key: Identifier[93,96] name="bar"
          value: Literal[109,110] value=1 raw="1"
  body[2]: ExpressionStatement[130,209]
    expression: AssignmentExpression[130,209] operator="="
      left: Identifier[130,133] name="foo"
      right: ObjectExpression[136,209]
        properties[0]: Property[140,145] kind="init"
          key: Identifier[140,141] name="_"
          value: Literal[143,145] raw="''"
        properties[1]: Property[170,187] kind="init"
          key: Identifier[170,173] name="bar"
          value: Literal[186,187] value=1 raw="1"
  body[3]: ExpressionStatement[211,293]
    expression: AssignmentExpression[211,293] operator="="
      left: Identifier[211,214] name="foo"
      right: ObjectExpression[217,293]
        properties[0]: Property[221,226] kind="init"
          key: Identifier[221,222] name="_"
          value: Literal[224,226] raw="''"
        properties[1]: Property[251,268] kind="init"
          key: Identifier[251,254] name="bar"
          value: Literal[267,268] value=1 raw="1"
  body[4]: ExpressionStatement[295,378]
    expression: AssignmentExpression[295,378] operator="="
      left: Identifier[295,298] name="foo"
      right: ObjectExpression[301,378]
        properties[0]: Property[305,310] kind="init"
          key: Identifier[305,306] name="_"
          value: Literal[308,310] raw="''"
        properties[1]: Property[335,375] kind="init"
          key: Identifier[335,338] name="bar"
          value: Literal[374,375] value=1 raw="1"
  body[5]: ExpressionStatement[400,449]
    expression: AssignmentExpression[400,449] operator="="
      left: Identifier[400,403] name="foo"
      right: ObjectExpression[406,449]
        properties[0]: Property[410,415] kind="init"
          key: Identifier[410,411] name="_"
          value: Literal[413,415] raw="''"
        properties[1]: SpreadElement[440,446]
          argument: Identifier[443,446] name="bar"
  body[6]: ExpressionStatement[461,565]
    expression: AssignmentExpression[461,565] operator="="
      left: Identifier[461,464] name="foo"
      right: ObjectExpression[467,565]
        properties[0]: Property[471,520] kind="init"
          key: Identifier[471,474] name="baz"
          value: ObjectExpression[476,520]
            properties: Property[501,518] kind="init"
              key: Identifier[501,504] name="foo"
              value: ArrayExpression[506,518]
                elements[0]: Literal[507,508] value=1 raw="1"
                elements[1]: Literal[510,511] value=2 raw="2"
                elements[2]: Literal[516,517] value=3 raw="3"
        properties[1]: Property[545,562] kind="init"
          key: Identifier[545,548] name="bar"
          value: Literal[561,562] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
foo = {
  bar: 1,
};

foo = {
  _: "",
  bar: 1,
};
foo = {
  _: "",
  bar: 1,
};

foo = {
  _: "",
  bar: 1,
};

foo = {
  _: "",
  bar: 1,
};
foo = {
  _: "",
  ...bar,
};
foo = {
  baz: {
    foo: [1, 2, 3],
  },
  bar: 1,
};
```

## prints {"mode":"minify"}: code

```
foo={bar:1};foo={_:"",bar:1};foo={_:"",bar:1};foo={_:"",bar:1};foo={_:"",bar:1};foo={_:"",...bar};foo={baz:{foo:[1,2,3]},bar:1};
```

## prints {"mode":"copy"}: code

```
foo = {
  // prettier-ignore
  bar:            1,
}

foo = {
  _: '',
  // prettier-ignore
  bar:            1,
}

/* comments */
foo = {
  _: '',
  // prettier-ignore
  bar:            1,         // comment
}

foo = {
  _: '',
  // prettier-ignore
  bar:            1,         /* comment */
}

foo = {
  _: '',
  // prettier-ignore
  bar:            /* comment */          1,
}

/* SpreadElement */
foo = {
  _: '',
  // prettier-ignore
  ...bar,
}

// Nested
foo = {
  baz: {
  // prettier-ignore
  foo: [1, 2,    3]
},
  // prettier-ignore
  bar:            1,
}

```
