## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[14,19] :[19,20] string[21,29|22,28]="value1" ,[29,30] name[33,38] :[38,39] string[40,48|41,47]="value2" ,[48,49] }[50,51] ;[51,52] const[54,59] name[60,61] =[62,63] {[64,65] name[66,71] :[71,72] string[73,81|74,80]="value1" ,[81,82] name[85,90] :[90,91] string[92,100|93,99]="value2" ,[100,101] }[102,103] ;[103,104] const[106,111] name[112,113] =[114,115] {[116,117] name[120,125] :[125,126] string[127,135|128,134]="value1" ,[135,136] name[137,142] :[142,143] string[144,152|145,151]="value2" ,[152,153] }[154,155] ;[155,156] const[158,163] name[164,165] =[166,167] {[168,169] name[172,177] :[177,178] string[179,187|180,186]="value1" ,[187,188] name[189,194] :[194,195] string[196,204|197,203]="value2" ,[204,205] }[206,207] ;[207,208] const[210,215] name[216,217] =[218,219] {[220,221] name[222,227] :[227,228] string[229,237|230,236]="value1" ,[237,238] name[239,244] :[244,245] string[246,254|247,253]="value2" ,[254,255] }[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: Identifier[6,7] name="a"
      init: ObjectExpression[10,51]
        properties[0]: Property[14,29] kind="init"
          key: Identifier[14,19] name="name1"
          value: Literal[21,29] value="value1" raw="'value1'"
        properties[1]: Property[33,48] kind="init"
          key: Identifier[33,38] name="name2"
          value: Literal[40,48] value="value2" raw="'value2'"
  body[1]: VariableDeclaration[54,104] kind="const"
    declarations: VariableDeclarator[60,103]
      id: Identifier[60,61] name="b"
      init: ObjectExpression[64,103]
        properties[0]: Property[66,81] kind="init"
          key: Identifier[66,71] name="name1"
          value: Literal[73,81] value="value1" raw="'value1'"
        properties[1]: Property[85,100] kind="init"
          key: Identifier[85,90] name="name2"
          value: Literal[92,100] value="value2" raw="'value2'"
  body[2]: VariableDeclaration[106,156] kind="const"
    declarations: VariableDeclarator[112,155]
      id: Identifier[112,113] name="c"
      init: ObjectExpression[116,155]
        properties[0]: Property[120,135] kind="init"
          key: Identifier[120,125] name="name1"
          value: Literal[127,135] value="value1" raw="'value1'"
        properties[1]: Property[137,152] kind="init"
          key: Identifier[137,142] name="name2"
          value: Literal[144,152] value="value2" raw="'value2'"
  body[3]: VariableDeclaration[158,208] kind="const"
    declarations: VariableDeclarator[164,207]
      id: Identifier[164,165] name="d"
      init: ObjectExpression[168,207]
        properties[0]: Property[172,187] kind="init"
          key: Identifier[172,177] name="name1"
          value: Literal[179,187] value="value1" raw="'value1'"
        properties[1]: Property[189,204] kind="init"
          key: Identifier[189,194] name="name2"
          value: Literal[196,204] value="value2" raw="'value2'"
  body[4]: VariableDeclaration[210,258] kind="const"
    declarations: VariableDeclarator[216,257]
      id: Identifier[216,217] name="e"
      init: ObjectExpression[220,257]
        properties[0]: Property[222,237] kind="init"
          key: Identifier[222,227] name="name1"
          value: Literal[229,237] value="value1" raw="'value1'"
        properties[1]: Property[239,254] kind="init"
          key: Identifier[239,244] name="name2"
          value: Literal[246,254] value="value2" raw="'value2'"
```

## prints {"mode":"beautify"}: code

```
const a = {
  name1: "value1",
  name2: "value2",
};

const b = { name1: "value1", name2: "value2" };

const c = {
  name1: "value1",
  name2: "value2",
};

const d = {
  name1: "value1",
  name2: "value2",
};

const e = { name1: "value1", name2: "value2" };
```

## prints {"mode":"minify"}: code

```
const a={name1:"value1",name2:"value2"};const b={name1:"value1",name2:"value2"};const c={name1:"value1",name2:"value2"};const d={name1:"value1",name2:"value2"};const e={name1:"value1",name2:"value2"};
```

## prints {"mode":"copy"}: code

```
const a = {
  name1: 'value1',
  name2: 'value2',
};

const b = { name1: 'value1',
  name2: 'value2',
};

const c = {
  name1: 'value1', name2: 'value2',
};

const d = {
  name1: 'value1', name2: 'value2', };

const e = { name1: 'value1', name2: 'value2', };

```
