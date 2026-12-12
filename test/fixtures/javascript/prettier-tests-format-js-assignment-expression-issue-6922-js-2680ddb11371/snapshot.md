## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] const[23,28] {[29,30] name[31,35] ,[35,36] name[37,43] }[44,45] =[46,47] name[48,53] name[54,61] .[61,62] delete[62,68] ([68,69] `[74,75] template[75,84] ${[84,86] name[86,95] }[95,96] template[96,107] ${[107,109] name[109,113] }[113,114] template[114,115] ${[115,117] name[117,131] }[131,132] template[132,132] `[132,133] ,[133,134] {[139,140] name[141,155] :[155,156] ([157,158] )[158,159] =>[160,162] true[163,167] }[168,169] )[172,173] ;[173,174] return[177,183] {[184,185] name[186,190] ,[190,191] name[192,198] }[199,200] ;[200,201] }[202,203] const[205,210] name[211,216] =[217,218] name[219,226] .[226,227] delete[227,233] ([233,234] string[237,285|238,284]="----------------------------------------------" ,[285,286] {[289,290] name[291,305] :[305,306] ([307,308] )[308,309] =>[310,312] true[313,317] }[318,319] )[320,321] ;[321,322] const[324,329] name[330,335] =[336,337] name[338,345] .[345,346] delete[346,352] ([352,353] string[356,405|357,404]="----------------------------------------------x" ,[405,406] {[409,410] name[411,425] :[425,426] ([427,428] )[428,429] =>[430,432] true[433,437] }[438,439] )[440,441] ;[441,442] const[444,449] name[450,455] =[456,457] name[458,465] .[465,466] delete[466,472] ([472,473] string[476,526|477,525]="----------------------------------------------xx" ,[526,527] {[530,531] name[532,546] :[546,547] ([548,549] )[549,550] =>[551,553] true[554,558] }[559,560] )[561,562] ;[562,563] const[565,570] name[571,576] =[577,578] name[579,586] .[586,587] delete[587,593] ([593,594] string[597,648|598,647]="----------------------------------------------xxx" ,[648,649] {[652,653] name[654,668] :[668,669] ([670,671] )[671,672] =>[673,675] true[676,680] }[681,682] )[683,684] ;[684,685] end=686
```

## parses: tree

```
Program[0,686] sourceType="module"
  body[0]: FunctionDeclaration[0,203] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,203]
      body[0]: VariableDeclaration[23,174] kind="const"
        declarations: VariableDeclarator[29,173]
          id: ObjectPattern[29,45]
            properties[0]: Property[31,35] shorthand kind="init"
              key: Identifier[31,35] name="data"
              value: Identifier[31,35] name="data"
            properties[1]: Property[37,43] shorthand kind="init"
              key: Identifier[37,43] name="status"
              value: Identifier[37,43] name="status"
          init: AwaitExpression[48,173]
            argument: CallExpression[54,173]
              callee: MemberExpression[54,68]
                object: Identifier[54,61] name="request"
                property: Identifier[62,68] name="delete"
              arguments[0]: TemplateLiteral[74,133]
                quasis[0]: TemplateElement[75,84] value={"raw":"/account/","cooked":"/account/"}
                quasis[1]: TemplateElement[96,107] value={"raw":"/documents/","cooked":"/documents/"}
                quasis[2]: TemplateElement[114,115] value={"raw":"/","cooked":"/"}
                quasis[3]: TemplateElement[132,132] value={"raw":"","cooked":""} tail
                expressions[0]: Identifier[86,95] name="accountId"
                expressions[1]: Identifier[109,113] name="type"
                expressions[2]: Identifier[117,131] name="documentNumber"
              arguments[1]: ObjectExpression[139,169]
                properties: Property[141,167] kind="init"
                  key: Identifier[141,155] name="validateStatus"
                  value: ArrowFunctionExpression[157,167] expression
                    body: Literal[163,167] value=true raw="true"
      body[1]: ReturnStatement[177,201]
        argument: ObjectExpression[184,200]
          properties[0]: Property[186,190] shorthand kind="init"
            key: Identifier[186,190] name="data"
            value: Identifier[186,190] name="data"
          properties[1]: Property[192,198] shorthand kind="init"
            key: Identifier[192,198] name="status"
            value: Identifier[192,198] name="status"
  body[1]: VariableDeclaration[205,322] kind="const"
    declarations: VariableDeclarator[211,321]
      id: Identifier[211,216] name="data1"
      init: CallExpression[219,321]
        callee: MemberExpression[219,233]
          object: Identifier[219,226] name="request"
          property: Identifier[227,233] name="delete"
        arguments[0]: Literal[237,285] value="----------------------------------------------" raw="'----------------------------------------------'"
        arguments[1]: ObjectExpression[289,319]
          properties: Property[291,317] kind="init"
            key: Identifier[291,305] name="validateStatus"
            value: ArrowFunctionExpression[307,317] expression
              body: Literal[313,317] value=true raw="true"
  body[2]: VariableDeclaration[324,442] kind="const"
    declarations: VariableDeclarator[330,441]
      id: Identifier[330,335] name="data2"
      init: CallExpression[338,441]
        callee: MemberExpression[338,352]
          object: Identifier[338,345] name="request"
          property: Identifier[346,352] name="delete"
        arguments[0]: Literal[356,405] value="----------------------------------------------x" raw="'----------------------------------------------x'"
        arguments[1]: ObjectExpression[409,439]
          properties: Property[411,437] kind="init"
            key: Identifier[411,425] name="validateStatus"
            value: ArrowFunctionExpression[427,437] expression
              body: Literal[433,437] value=true raw="true"
  body[3]: VariableDeclaration[444,563] kind="const"
    declarations: VariableDeclarator[450,562]
      id: Identifier[450,455] name="data3"
      init: CallExpression[458,562]
        callee: MemberExpression[458,472]
          object: Identifier[458,465] name="request"
          property: Identifier[466,472] name="delete"
        arguments[0]: Literal[476,526] value="----------------------------------------------xx" raw="'----------------------------------------------xx'"
        arguments[1]: ObjectExpression[530,560]
          properties: Property[532,558] kind="init"
            key: Identifier[532,546] name="validateStatus"
            value: ArrowFunctionExpression[548,558] expression
              body: Literal[554,558] value=true raw="true"
  body[4]: VariableDeclaration[565,685] kind="const"
    declarations: VariableDeclarator[571,684]
      id: Identifier[571,576] name="data4"
      init: CallExpression[579,684]
        callee: MemberExpression[579,593]
          object: Identifier[579,586] name="request"
          property: Identifier[587,593] name="delete"
        arguments[0]: Literal[597,648] value="----------------------------------------------xxx" raw="'----------------------------------------------xxx'"
        arguments[1]: ObjectExpression[652,682]
          properties: Property[654,680] kind="init"
            key: Identifier[654,668] name="validateStatus"
            value: ArrowFunctionExpression[670,680] expression
              body: Literal[676,680] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  const { data, status } =
    await request.delete(
      `/account/${accountId}/documents/${type}/${documentNumber}`,
      { validateStatus: () => true }
    );
  return { data: data, status: status };
}
const data1 =
  request.delete(
    "----------------------------------------------",
    { validateStatus: () => true }
  );
const data2 =
  request.delete(
    "----------------------------------------------x",
    { validateStatus: () => true }
  );
const data3 =
  request.delete(
    "----------------------------------------------xx",
    { validateStatus: () => true }
  );
const data4 =
  request.delete(
    "----------------------------------------------xxx",
    { validateStatus: () => true }
  );
```

## prints {"mode":"minify"}: code

```
async function f(){const{data,status}=await request.delete(`/account/${accountId}/documents/${type}/${documentNumber}`,{validateStatus:()=>true});return{data:data,status:status}}const data1=request.delete("----------------------------------------------",{validateStatus:()=>true});const data2=request.delete("----------------------------------------------x",{validateStatus:()=>true});const data3=request.delete("----------------------------------------------xx",{validateStatus:()=>true});const data4=request.delete("----------------------------------------------xxx",{validateStatus:()=>true});
```

## prints {"mode":"copy"}: code

```
async function f() {
  const { data, status } = await request.delete(
    `/account/${accountId}/documents/${type}/${documentNumber}`,
    { validateStatus: () => true }
  );
  return { data, status };
}

const data1 = request.delete(
  '----------------------------------------------',
  { validateStatus: () => true }
);

const data2 = request.delete(
  '----------------------------------------------x',
  { validateStatus: () => true }
);

const data3 = request.delete(
  '----------------------------------------------xx',
  { validateStatus: () => true }
);

const data4 = request.delete(
  '----------------------------------------------xxx',
  { validateStatus: () => true }
);

```
