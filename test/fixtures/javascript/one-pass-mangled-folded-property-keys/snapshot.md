## tokenizes: tokens

```
comment[0,81|2,81|0,2]// function[82,90] name[91,95] ([95,96] name[96,102] )[102,103] {[104,105] const[107,112] name[113,116] =[117,118] string[119,126|120,125]="first" +/-[127,128] string[129,135|130,134]="Name" ;[135,136] const[138,143] name[144,145] =[146,147] {[148,149] name[150,159] :[159,160] num[161,162] ,[162,163] name[164,172] :[172,173] num[174,175] ,[175,176] [[177,178] name[178,181] +/-[182,183] string[184,187|185,186]="s" ][187,188] :[188,189] num[190,191] }[192,193] ;[193,194] const[196,201] {[202,203] [[204,205] string[205,211|206,210]="last" +/-[212,213] string[214,220|215,219]="Name" ][220,221] :[221,222] name[223,227] }[228,229] =[230,231] name[232,233] ;[233,234] name[236,237] [[237,238] string[238,245|239,244]="first" +/-[246,247] string[248,254|249,253]="Name" ][254,255] _=[256,258] name[259,265] ;[265,266] return[268,274] [[275,276] name[276,277] [[277,278] name[278,281] ][281,282] ,[282,283] name[284,285] .[285,286] name[286,295] ,[295,296] name[297,298] .[298,299] name[299,309] ,[309,310] name[311,312] .[312,313] name[313,321] ,[321,322] name[323,327] ][327,328] ;[328,329] }[330,331] name[332,339] .[339,340] name[340,343] ([343,344] name[344,348] ([348,349] num[349,350] )[350,351] .[351,352] name[352,356] ([356,357] )[357,358] )[358,359] ;[359,360] end=361
```

## parses: tree

```
Program[0,361] sourceType="module"
  body[0]: FunctionDeclaration[82,331]
    id: Identifier[91,95] name="read"
    params: Identifier[96,102] name="suffix"
    body: BlockStatement[104,331]
      body[0]: VariableDeclaration[107,136] kind="const"
        declarations: VariableDeclarator[113,135]
          id: Identifier[113,116] name="key"
          init: BinaryExpression[119,135] operator="+"
            left: Literal[119,126] value="first" raw="\"first\""
            right: Literal[129,135] value="Name" raw="\"Name\""
      body[1]: VariableDeclaration[138,194] kind="const"
        declarations: VariableDeclarator[144,193]
          id: Identifier[144,145] name="o"
          init: ObjectExpression[148,193]
            properties[0]: Property[150,162] kind="init"
              key: Identifier[150,159] name="firstName"
              value: Literal[161,162] value=1 raw="1"
            properties[1]: Property[164,175] kind="init"
              key: Identifier[164,172] name="lastName"
              value: Literal[174,175] value=2 raw="2"
            properties[2]: Property[177,191] computed kind="init"
              key: BinaryExpression[178,187] operator="+"
                left: Identifier[178,181] name="key"
                right: Literal[184,187] value="s" raw="\"s\""
              value: Literal[190,191] value=3 raw="3"
      body[2]: VariableDeclaration[196,234] kind="const"
        declarations: VariableDeclarator[202,233]
          id: ObjectPattern[202,229]
            properties: Property[204,227] computed kind="init"
              key: BinaryExpression[205,220] operator="+"
                left: Literal[205,211] value="last" raw="\"last\""
                right: Literal[214,220] value="Name" raw="\"Name\""
              value: Identifier[223,227] name="last"
          init: Identifier[232,233] name="o"
      body[3]: ExpressionStatement[236,266]
        expression: AssignmentExpression[236,265] operator="+="
          left: MemberExpression[236,255] computed
            object: Identifier[236,237] name="o"
            property: BinaryExpression[238,254] operator="+"
              left: Literal[238,245] value="first" raw="\"first\""
              right: Literal[248,254] value="Name" raw="\"Name\""
          right: Identifier[259,265] name="suffix"
      body[4]: ReturnStatement[268,329]
        argument: ArrayExpression[275,328]
          elements[0]: MemberExpression[276,282] computed
            object: Identifier[276,277] name="o"
            property: Identifier[278,281] name="key"
          elements[1]: MemberExpression[284,295]
            object: Identifier[284,285] name="o"
            property: Identifier[286,295] name="firstName"
          elements[2]: MemberExpression[297,309]
            object: Identifier[297,298] name="o"
            property: Identifier[299,309] name="firstNames"
          elements[3]: MemberExpression[311,321]
            object: Identifier[311,312] name="o"
            property: Identifier[313,321] name="lastName"
          elements[4]: Identifier[323,327] name="last"
  body[1]: ExpressionStatement[332,360]
    expression: CallExpression[332,359]
      callee: MemberExpression[332,343]
        object: Identifier[332,339] name="console"
        property: Identifier[340,343] name="log"
      arguments: CallExpression[344,358]
        callee: MemberExpression[344,356]
          object: CallExpression[344,351]
            callee: Identifier[344,348] name="read"
            arguments: Literal[349,350] value=4 raw="4"
          property: Identifier[352,356] name="join"
```

## prints {"mode":"beautify"}: code

```
function read(suffix) {
  const key = "first" + "Name";
  const o = { firstName: 1, lastName: 2, [key + "s"]: 3 };
  const { ["last" + "Name"]: last } = o;
  o["first" + "Name"] += suffix;
  return [o[key], o.firstName, o.firstNames, o.lastName, last];
}
console.log(read(4).join());
```

## prints {"mode":"minify"}: code

```
function read(suffix){const key="first"+"Name";const o={firstName:1,lastName:2,[key+"s"]:3};const{["last"+"Name"]:last}=o;o["first"+"Name"]+=suffix;return[o[key],o.firstName,o.firstNames,o.lastName,last]}console.log(read(4).join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"properties":true}}: code

```
function read(s){let a={o:1,i:2,["m"]:3},{["i"]:e}=a;return a.o+=s,[a.o,a.o,a.m,a.i,e]}console.log(read(4).join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"properties":{"keep_quoted":true}}}: code

```
function read(s){let a={o:1,i:2,["m"]:3},{["i"]:e}=a;return a.o+=s,[a.o,a.o,a.m,a.i,e]}console.log(read(4).join());
```

## prints {"mode":"copy"}: code

```
// A key folded from parts is the property a `.` names, so it takes its new name.
function read(suffix) {
	const key = "first" + "Name";
	const o = { firstName: 1, lastName: 2, [key + "s"]: 3 };
	const { ["last" + "Name"]: last } = o;
	o["first" + "Name"] += suffix;
	return [o[key], o.firstName, o.firstNames, o.lastName, last];
}
console.log(read(4).join());

```
