## tokenizes: tokens

```
name[0,3] =[4,5] {[6,7] name[10,13] :[13,14] string[15,17|16,16]="" ,[17,18] num[21,22] :[22,23] string[24,26|25,25]="" }[27,28] ;[28,29] name[31,34] =[35,36] {[37,38] string[41,46|42,45]="bar" :[46,47] string[48,50|49,49]="" ,[50,51] num[54,55] :[55,56] string[57,59|58,58]="" }[60,61] ;[61,62] name[64,67] =[68,69] {[70,71] string[74,83|75,82]="foo-bar" :[83,84] string[85,87|86,86]="" ,[87,88] num[91,92] :[92,93] string[94,96|95,95]="" }[97,98] ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: Identifier[0,3] name="obj"
      right: ObjectExpression[6,28]
        properties[0]: Property[10,17] kind="init"
          key: Identifier[10,13] name="foo"
          value: Literal[15,17] raw="\"\""
        properties[1]: Property[21,26] kind="init"
          key: Literal[21,22] value=1 raw="1"
          value: Literal[24,26] raw="\"\""
  body[1]: ExpressionStatement[31,62]
    expression: AssignmentExpression[31,61] operator="="
      left: Identifier[31,34] name="obj"
      right: ObjectExpression[37,61]
        properties[0]: Property[41,50] kind="init"
          key: Literal[41,46] value="bar" raw="\"bar\""
          value: Literal[48,50] raw="\"\""
        properties[1]: Property[54,59] kind="init"
          key: Literal[54,55] value=1 raw="1"
          value: Literal[57,59] raw="\"\""
  body[2]: ExpressionStatement[64,99]
    expression: AssignmentExpression[64,98] operator="="
      left: Identifier[64,67] name="obj"
      right: ObjectExpression[70,98]
        properties[0]: Property[74,87] kind="init"
          key: Literal[74,83] value="foo-bar" raw="\"foo-bar\""
          value: Literal[85,87] raw="\"\""
        properties[1]: Property[91,96] kind="init"
          key: Literal[91,92] value=1 raw="1"
          value: Literal[94,96] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
obj = {
  foo: "",
  1: "",
};

obj = {
  bar: "",
  1: "",
};

obj = {
  "foo-bar": "",
  1: "",
};
```

## prints {"mode":"minify"}: code

```
obj={foo:"",1:""};obj={bar:"",1:""};obj={"foo-bar":"",1:""};
```

## prints {"mode":"copy"}: code

```
obj = {
  foo: "",
  1: ""
};

obj = {
  "bar": "",
  1: ""
};

obj = {
  "foo-bar": "",
  1: ""
};

```
