## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,34] =[35,36] {[37,38] name[39,42] :[42,43] num[44,46] }[47,48] ;[48,49] return[51,57] name[58,65] ?.[65,67] name[67,70] +/-[71,72] num[73,74] ;[74,75] }[76,77] function[78,86] name[87,92] ([92,93] )[93,94] {[95,96] const[98,103] name[104,108] =[109,110] [[111,112] num[112,113] ,[113,114] num[115,116] ][116,117] ;[117,118] return[120,126] name[127,131] ?.[131,133] [[133,134] num[134,135] ][135,136] ;[136,137] }[138,139] function[140,148] name[149,155] ([155,156] )[156,157] {[158,159] const[161,166] name[167,174] =[175,176] {[177,178] name[179,184] :[184,185] {[186,187] name[188,193] :[193,194] num[195,196] }[197,198] }[199,200] ;[200,201] return[203,209] name[210,217] .[217,218] name[218,223] ?.[223,225] name[225,230] ;[230,231] }[232,233] function[234,242] name[243,250] ([250,251] name[251,254] )[254,255] {[256,257] const[259,264] name[265,272] =[273,274] {[275,276] name[277,280] :[280,281] num[282,284] }[285,286] ;[286,287] return[289,295] name[296,303] ?.[303,305] [[305,306] name[306,309] ][309,310] ;[310,311] }[312,313] name[314,321] .[321,322] name[322,325] ([325,326] name[326,332] ([332,333] )[333,334] ,[334,335] name[336,341] ([341,342] )[342,343] ,[343,344] name[345,351] ([351,352] )[352,353] ,[353,354] name[355,362] ([362,363] string[363,368|364,367]="key" )[368,369] )[369,370] ;[370,371] end=372
```

## parses: tree

```
Program[0,372] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,15] name="object"
    body: BlockStatement[18,77]
      body[0]: VariableDeclaration[21,49] kind="const"
        declarations: VariableDeclarator[27,48]
          id: Identifier[27,34] name="options"
          init: ObjectExpression[37,48]
            properties: Property[39,46] kind="init"
              key: Identifier[39,42] name="key"
              value: Literal[44,46] value=42 raw="42"
      body[1]: ReturnStatement[51,75]
        argument: BinaryExpression[58,74] operator="+"
          left: ChainExpression[58,70]
            expression: MemberExpression[58,70] optional
              object: Identifier[58,65] name="options"
              property: Identifier[67,70] name="key"
          right: Literal[73,74] value=1 raw="1"
  body[1]: FunctionDeclaration[78,139]
    id: Identifier[87,92] name="array"
    body: BlockStatement[95,139]
      body[0]: VariableDeclaration[98,118] kind="const"
        declarations: VariableDeclarator[104,117]
          id: Identifier[104,108] name="list"
          init: ArrayExpression[111,117]
            elements[0]: Literal[112,113] value=1 raw="1"
            elements[1]: Literal[115,116] value=2 raw="2"
      body[1]: ReturnStatement[120,137]
        argument: ChainExpression[127,136]
          expression: MemberExpression[127,136] computed optional
            object: Identifier[127,131] name="list"
            property: Literal[134,135] value=1 raw="1"
  body[2]: FunctionDeclaration[140,233]
    id: Identifier[149,155] name="nested"
    body: BlockStatement[158,233]
      body[0]: VariableDeclaration[161,201] kind="const"
        declarations: VariableDeclarator[167,200]
          id: Identifier[167,174] name="options"
          init: ObjectExpression[177,200]
            properties: Property[179,198] kind="init"
              key: Identifier[179,184] name="inner"
              value: ObjectExpression[186,198]
                properties: Property[188,196] kind="init"
                  key: Identifier[188,193] name="value"
                  value: Literal[195,196] value=3 raw="3"
      body[1]: ReturnStatement[203,231]
        argument: ChainExpression[210,230]
          expression: MemberExpression[210,230] optional
            object: MemberExpression[210,223]
              object: Identifier[210,217] name="options"
              property: Identifier[218,223] name="inner"
            property: Identifier[225,230] name="value"
  body[3]: FunctionDeclaration[234,313]
    id: Identifier[243,250] name="unknown"
    params: Identifier[251,254] name="key"
    body: BlockStatement[256,313]
      body[0]: VariableDeclaration[259,287] kind="const"
        declarations: VariableDeclarator[265,286]
          id: Identifier[265,272] name="options"
          init: ObjectExpression[275,286]
            properties: Property[277,284] kind="init"
              key: Identifier[277,280] name="key"
              value: Literal[282,284] value=42 raw="42"
      body[1]: ReturnStatement[289,311]
        argument: ChainExpression[296,310]
          expression: MemberExpression[296,310] computed optional
            object: Identifier[296,303] name="options"
            property: Identifier[306,309] name="key"
  body[4]: ExpressionStatement[314,371]
    expression: CallExpression[314,370]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments[0]: CallExpression[326,334]
        callee: Identifier[326,332] name="object"
      arguments[1]: CallExpression[336,343]
        callee: Identifier[336,341] name="array"
      arguments[2]: CallExpression[345,353]
        callee: Identifier[345,351] name="nested"
      arguments[3]: CallExpression[355,369]
        callee: Identifier[355,362] name="unknown"
        arguments: Literal[363,368] value="key" raw="\"key\""
```

## prints {"mode":"beautify"}: code

```
function object() {
  const options = { key: 42 };
  return options?.key + 1;
}
function array() {
  const list = [1, 2];
  return list?.[1];
}
function nested() {
  const options = { inner: { value: 3 } };
  return options.inner?.value;
}
function unknown(key) {
  const options = { key: 42 };
  return options?.[key];
}
console.log(object(), array(), nested(), unknown("key"));
```

## prints {"mode":"minify"}: code

```
function object(){const options={key:42};return options?.key+1}function array(){const list=[1,2];return list?.[1]}function nested(){const options={inner:{value:3}};return options.inner?.value}function unknown(key){const options={key:42};return options?.[key]}console.log(object(),array(),nested(),unknown("key"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function object(){return 43}function array(){return 2}function nested(){return 3}function unknown(key){return{key:42}[key]}console.log(object(),array(),nested(),unknown("key"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function object(){return 43}function array(){return 2}function nested(){return 3}function unknown(n){return{key:42}[n]}console.log(object(),array(),nested(),unknown("key"));
```

## prints {"mode":"copy"}: code

```
function object() {
	const options = { key: 42 };
	return options?.key + 1;
}
function array() {
	const list = [1, 2];
	return list?.[1];
}
function nested() {
	const options = { inner: { value: 3 } };
	return options.inner?.value;
}
function unknown(key) {
	const options = { key: 42 };
	return options?.[key];
}
console.log(object(), array(), nested(), unknown("key"));

```
