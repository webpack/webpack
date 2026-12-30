## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,15] :[15,16] num[17,18] }[19,20] ;[20,21] var[22,25] name[26,27] =[28,29] num[30,31] ;[31,32] switch[33,39] ([40,41] name[41,42] )[42,43] {[44,45] case[47,51] num[52,53] :[53,54] name[57,58] .[58,59] name[59,64] _=[65,68] num[69,70] ;[70,71] }[72,73] switch[74,80] ([81,82] name[82,83] )[83,84] {[85,86] case[88,92] num[93,94] :[94,95] name[98,99] .[99,100] name[100,105] _=[106,109] num[110,111] ;[111,112] }[113,114] switch[115,121] ([122,123] name[123,124] )[124,125] {[126,127] case[129,133] num[134,135] :[135,136] name[139,140] .[140,141] name[141,146] _=[147,151] num[152,153] ;[153,154] }[155,156] switch[157,163] ([164,165] name[165,166] )[166,167] {[168,169] case[171,175] num[176,177] :[177,178] break[181,186] ;[186,187] default[189,196] :[196,197] name[200,201] .[201,202] name[202,207] _=[208,211] num[212,213] ;[213,214] }[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,230] .[230,231] name[231,236] )[236,237] ;[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[8,20]
        properties: Property[10,18] kind="init"
          key: Identifier[10,15] name="value"
          value: Literal[17,18] value=8 raw="8"
  body[1]: VariableDeclaration[22,32] kind="var"
    declarations: VariableDeclarator[26,31]
      id: Identifier[26,27] name="d"
      init: Literal[30,31] value=1 raw="1"
  body[2]: SwitchStatement[33,73]
    discriminant: Identifier[41,42] name="d"
    cases: SwitchCase[47,71]
      test: Literal[52,53] value=1 raw="1"
      consequent: ExpressionStatement[57,71]
        expression: AssignmentExpression[57,70] operator=">>="
          left: MemberExpression[57,64]
            object: Identifier[57,58] name="x"
            property: Identifier[59,64] name="value"
          right: Literal[69,70] value=1 raw="1"
  body[3]: SwitchStatement[74,114]
    discriminant: Identifier[82,83] name="d"
    cases: SwitchCase[88,112]
      test: Literal[93,94] value=1 raw="1"
      consequent: ExpressionStatement[98,112]
        expression: AssignmentExpression[98,111] operator="<<="
          left: MemberExpression[98,105]
            object: Identifier[98,99] name="x"
            property: Identifier[100,105] name="value"
          right: Literal[110,111] value=3 raw="3"
  body[4]: SwitchStatement[115,156]
    discriminant: Identifier[123,124] name="d"
    cases: SwitchCase[129,154]
      test: Literal[134,135] value=1 raw="1"
      consequent: ExpressionStatement[139,154]
        expression: AssignmentExpression[139,153] operator=">>>="
          left: MemberExpression[139,146]
            object: Identifier[139,140] name="x"
            property: Identifier[141,146] name="value"
          right: Literal[152,153] value=2 raw="2"
  body[5]: SwitchStatement[157,216]
    discriminant: Identifier[165,166] name="d"
    cases[0]: SwitchCase[171,187]
      test: Literal[176,177] value=2 raw="2"
      consequent: BreakStatement[181,187]
    cases[1]: SwitchCase[189,214]
      consequent: ExpressionStatement[200,214]
        expression: AssignmentExpression[200,213] operator=">>="
          left: MemberExpression[200,207]
            object: Identifier[200,201] name="x"
            property: Identifier[202,207] name="value"
          right: Literal[212,213] value=1 raw="1"
  body[6]: ExpressionStatement[217,238]
    expression: CallExpression[217,237]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: MemberExpression[229,236]
        object: Identifier[229,230] name="x"
        property: Identifier[231,236] name="value"
```

## prints {"mode":"beautify"}: code

```
var x = { value: 8 };
var d = 1;
switch (d) {
  case 1:
    x.value >>= 1;
}
switch (d) {
  case 1:
    x.value <<= 3;
}
switch (d) {
  case 1:
    x.value >>>= 2;
}
switch (d) {
  case 2:
    break;
  default:
    x.value >>= 1;
}
console.log(x.value);
```

## prints {"mode":"minify"}: code

```
var x={value:8};var d=1;switch(d){case 1:x.value>>=1}switch(d){case 1:x.value<<=3}switch(d){case 1:x.value>>>=2}switch(d){case 2:break;default:x.value>>=1}console.log(x.value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x={value:8},d=1;if(d===1)x.value>>=1;if(d===1)x.value<<=3;if(d===1)x.value>>>=2;if(d!==2)x.value>>=1;console.log(x.value);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x={value:8},d=1;if(d===1)x.value>>=1;if(d===1)x.value<<=3;if(d===1)x.value>>>=2;if(d!==2)x.value>>=1;console.log(x.value);
```

## prints {"mode":"copy"}: code

```
var x = { value: 8 };
var d = 1;
switch (d) {
	case 1:
		x.value >>= 1;
}
switch (d) {
	case 1:
		x.value <<= 3;
}
switch (d) {
	case 1:
		x.value >>>= 2;
}
switch (d) {
	case 2:
		break;
	default:
		x.value >>= 1;
}
console.log(x.value);

```
