## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[14,15] :[15,16] true[17,21] ,[21,22] name[25,26] :[26,27] {[28,29] name[34,36] :[36,37] string[38,45|39,44]="hello" }[48,49] ,[49,50] name[53,54] :[54,55] false[56,61] }[62,63] ;[63,64] const[66,71] name[72,77] =[78,79] {[80,81] name[84,97] :[97,98] string[99,113|100,112]="a-long-value" ,[113,114] name[117,130] :[130,131] {[132,133] name[138,140] :[140,141] string[142,163|143,162]="a-really-long-value" ,[163,164] name[169,171] :[171,172] string[173,201|174,200]="a-really-really-long-value" ,[201,202] }[205,206] ,[206,207] name[210,223] :[223,224] string[225,243|226,242]="a-long-value-too" }[244,245] ;[245,246] const[248,253] name[254,259] =[260,261] {[262,263] name[266,279] :[279,280] string[281,299|282,298]="a-long-value-too" ,[299,300] name[303,325] :[325,326] name[327,328] ==/!=/===/!==[329,332] name[333,334] ,[334,335] }[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: VariableDeclaration[0,64] kind="const"
    declarations: VariableDeclarator[6,63]
      id: Identifier[6,7] name="a"
      init: ObjectExpression[10,63]
        properties[0]: Property[14,21] kind="init"
          key: Identifier[14,15] name="b"
          value: Literal[17,21] value=true raw="true"
        properties[1]: Property[25,49] kind="init"
          key: Identifier[25,26] name="c"
          value: ObjectExpression[28,49]
            properties: Property[34,45] kind="init"
              key: Identifier[34,36] name="c1"
              value: Literal[38,45] value="hello" raw="'hello'"
        properties[2]: Property[53,61] kind="init"
          key: Identifier[53,54] name="d"
          value: Literal[56,61] value=false raw="false"
  body[1]: VariableDeclaration[66,246] kind="const"
    declarations: VariableDeclarator[72,245]
      id: Identifier[72,77] name="aLong"
      init: ObjectExpression[80,245]
        properties[0]: Property[84,113] kind="init"
          key: Identifier[84,97] name="bHasALongName"
          value: Literal[99,113] value="a-long-value" raw="'a-long-value'"
        properties[1]: Property[117,206] kind="init"
          key: Identifier[117,130] name="cHasALongName"
          value: ObjectExpression[132,206]
            properties[0]: Property[138,163] kind="init"
              key: Identifier[138,140] name="c1"
              value: Literal[142,163] value="a-really-long-value" raw="'a-really-long-value'"
            properties[1]: Property[169,201] kind="init"
              key: Identifier[169,171] name="c2"
              value: Literal[173,201] value="a-really-really-long-value" raw="'a-really-really-long-value'"
        properties[2]: Property[210,243] kind="init"
          key: Identifier[210,223] name="dHasALongName"
          value: Literal[225,243] value="a-long-value-too" raw="'a-long-value-too'"
  body[2]: VariableDeclaration[248,338] kind="const"
    declarations: VariableDeclarator[254,337]
      id: Identifier[254,259] name="bLong"
      init: ObjectExpression[262,337]
        properties[0]: Property[266,299] kind="init"
          key: Identifier[266,279] name="dHasALongName"
          value: Literal[281,299] value="a-long-value-too" raw="'a-long-value-too'"
        properties[1]: Property[303,334] kind="init"
          key: Identifier[303,325] name="eHasABooleanExpression"
          value: BinaryExpression[327,334] operator="==="
            left: Identifier[327,328] name="a"
            right: Identifier[333,334] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = {
  b: true,
  c: {
    c1: "hello",
  },
  d: false,
};

const aLong = {
  bHasALongName: "a-long-value",
  cHasALongName: {
    c1: "a-really-long-value",
    c2: "a-really-really-long-value",
  },
  dHasALongName: "a-long-value-too",
};

const bLong = {
  dHasALongName: "a-long-value-too",
  eHasABooleanExpression: a === a,
};
```

## prints {"mode":"minify"}: code

```
const a={b:true,c:{c1:"hello"},d:false};const aLong={bHasALongName:"a-long-value",cHasALongName:{c1:"a-really-long-value",c2:"a-really-really-long-value"},dHasALongName:"a-long-value-too"};const bLong={dHasALongName:"a-long-value-too",eHasABooleanExpression:a===a};
```

## prints {"mode":"copy"}: code

```
const a = {
  b: true,
  c: {
    c1: 'hello'
  },
  d: false
};

const aLong = {
  bHasALongName: 'a-long-value',
  cHasALongName: {
    c1: 'a-really-long-value',
    c2: 'a-really-really-long-value',
  },
  dHasALongName: 'a-long-value-too'
};

const bLong = {
  dHasALongName: 'a-long-value-too',
  eHasABooleanExpression: a === a,
};

```
