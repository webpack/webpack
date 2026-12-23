## tokenizes: tokens

```
export[0,6] function[7,15] name[16,29] ([29,30] )[30,31] {[32,33] return[38,44] new[45,48] name[49,61] ([61,62] )[62,63] ;[63,64] }[65,66] export[67,73] class[74,79] name[80,92] extends[93,100] name[101,111] {[112,113] name[118,125] ([125,126] name[126,131] ,[131,132] name[133,140] )[140,141] {[142,143] name[152,155] name[156,174] =[175,176] false[177,182] ;[182,183] name[192,195] name[196,203] ;[203,204] name[213,216] name[217,221] ;[221,222] if[232,234] ([235,236] name[236,243] )[243,244] {[245,246] if[259,261] ([262,263] typeof[263,269] name[270,277] ==/!=/===/!==[278,281] string[282,290|283,289]="object" )[290,291] {[292,293] ([310,311] {[311,312] name[313,331] =[332,333] false[334,339] ,[339,340] name[341,348] ,[348,349] name[350,354] }[355,356] =[357,358] name[359,366] )[366,367] ;[367,368] }[381,382] else[383,387] {[388,389] name[406,413] =[414,415] name[416,423] ;[423,424] }[437,438] }[447,448] return[458,464] this[465,469] .[469,470] name[470,474] ([474,475] {[475,476] name[489,493] :[493,494] name[495,499] ||[500,502] string[503,512|504,511]="matches" ,[512,513] name[526,533] :[533,534] name[535,542] ||[543,545] name[546,552] .[552,553] name[553,560] ,[560,561] name[574,580] :[580,581] {[582,583] name[600,605] ,[605,606] }[619,620] ,[620,621] name[634,638] :[638,639] ([640,641] name[641,646] )[646,647] =>[648,650] name[667,675] ([675,676] name[676,681] )[681,682] ||[683,685] ([702,703] name[703,708] ==/!=/===/!==[709,712] string[713,715|714,714]="" &&[716,718] name[719,737] )[737,738] ||[739,741] name[758,763] .[763,764] name[764,770] ([770,771] name[771,776] )[776,777] ==/!=/===/!==[778,781] +/-[782,783] num[783,784] ,[784,785] }[794,795] )[795,796] ;[796,797] }[802,803] }[804,805] name[806,819] .[819,820] name[820,829] =[830,831] name[832,844] .[844,845] name[845,854] ;[854,855] end=856
```

## parses: tree

```
Program[0,856] sourceType="module"
  body[0]: ExportNamedDeclaration[0,66]
    declaration: FunctionDeclaration[7,66]
      id: Identifier[16,29] name="string_create"
      body: BlockStatement[32,66]
        body: ReturnStatement[38,64]
          argument: NewExpression[45,63]
            callee: Identifier[49,61] name="StringSchema"
  body[1]: ExportNamedDeclaration[67,805]
    declaration: ClassDeclaration[74,805]
      id: Identifier[80,92] name="StringSchema"
      superClass: Identifier[101,111] name="BaseSchema"
      body: ClassBody[112,805]
        body: MethodDefinition[118,803] kind="method"
          key: Identifier[118,125] name="matches"
          value: FunctionExpression[125,803]
            params[0]: Identifier[126,131] name="regex"
            params[1]: Identifier[133,140] name="options"
            body: BlockStatement[142,803]
              body[0]: VariableDeclaration[152,183] kind="let"
                declarations: VariableDeclarator[156,182]
                  id: Identifier[156,174] name="excludeEmptyString"
                  init: Literal[177,182] value=false raw="false"
              body[1]: VariableDeclaration[192,204] kind="let"
                declarations: VariableDeclarator[196,203]
                  id: Identifier[196,203] name="message"
              body[2]: VariableDeclaration[213,222] kind="let"
                declarations: VariableDeclarator[217,221]
                  id: Identifier[217,221] name="name"
              body[3]: IfStatement[232,448]
                test: Identifier[236,243] name="options"
                consequent: BlockStatement[245,448]
                  body: IfStatement[259,438]
                    test: BinaryExpression[263,290] operator="==="
                      left: UnaryExpression[263,277] prefix operator="typeof"
                        argument: Identifier[270,277] name="options"
                      right: Literal[282,290] value="object" raw="\"object\""
                    consequent: BlockStatement[292,382]
                      body: ExpressionStatement[310,368]
                        expression: AssignmentExpression[311,366] operator="="
                          left: ObjectPattern[311,356]
                            properties[0]: Property[313,339] shorthand kind="init"
                              key: Identifier[313,331] name="excludeEmptyString"
                              value: AssignmentPattern[313,339]
                                left: Identifier[313,331] name="excludeEmptyString"
                                right: Literal[334,339] value=false raw="false"
                            properties[1]: Property[341,348] shorthand kind="init"
                              key: Identifier[341,348] name="message"
                              value: Identifier[341,348] name="message"
                            properties[2]: Property[350,354] shorthand kind="init"
                              key: Identifier[350,354] name="name"
                              value: Identifier[350,354] name="name"
                          right: Identifier[359,366] name="options"
                    alternate: BlockStatement[388,438]
                      body: ExpressionStatement[406,424]
                        expression: AssignmentExpression[406,423] operator="="
                          left: Identifier[406,413] name="message"
                          right: Identifier[416,423] name="options"
              body[4]: ReturnStatement[458,797]
                argument: CallExpression[465,796]
                  callee: MemberExpression[465,474]
                    object: ThisExpression[465,469]
                    property: Identifier[470,474] name="test"
                  arguments: ObjectExpression[475,795]
                    properties[0]: Property[489,512] kind="init"
                      key: Identifier[489,493] name="name"
                      value: LogicalExpression[495,512] operator="||"
                        left: Identifier[495,499] name="name"
                        right: Literal[503,512] value="matches" raw="\"matches\""
                    properties[1]: Property[526,560] kind="init"
                      key: Identifier[526,533] name="message"
                      value: LogicalExpression[535,560] operator="||"
                        left: Identifier[535,542] name="message"
                        right: MemberExpression[546,560]
                          object: Identifier[546,552] name="string"
                          property: Identifier[553,560] name="matches"
                    properties[2]: Property[574,620] kind="init"
                      key: Identifier[574,580] name="params"
                      value: ObjectExpression[582,620]
                        properties: Property[600,605] shorthand kind="init"
                          key: Identifier[600,605] name="regex"
                          value: Identifier[600,605] name="regex"
                    properties[3]: Property[634,784] kind="init"
                      key: Identifier[634,638] name="test"
                      value: ArrowFunctionExpression[640,784] expression
                        params: Identifier[641,646] name="value"
                        body: LogicalExpression[667,784] operator="||"
                          left: LogicalExpression[667,738] operator="||"
                            left: CallExpression[667,682]
                              callee: Identifier[667,675] name="isAbsent"
                              arguments: Identifier[676,681] name="value"
                            right: LogicalExpression[703,737] operator="&&"
                              left: BinaryExpression[703,715] operator="==="
                                left: Identifier[703,708] name="value"
                                right: Literal[713,715] raw="\"\""
                              right: Identifier[719,737] name="excludeEmptyString"
                          right: BinaryExpression[758,784] operator="!=="
                            left: CallExpression[758,777]
                              callee: MemberExpression[758,770]
                                object: Identifier[758,763] name="value"
                                property: Identifier[764,770] name="search"
                              arguments: Identifier[771,776] name="regex"
                            right: UnaryExpression[782,784] prefix operator="-"
                              argument: Literal[783,784] value=1 raw="1"
  body[2]: ExpressionStatement[806,855]
    expression: AssignmentExpression[806,854] operator="="
      left: MemberExpression[806,829]
        object: Identifier[806,819] name="string_create"
        property: Identifier[820,829] name="prototype"
      right: MemberExpression[832,854]
        object: Identifier[832,844] name="StringSchema"
        property: Identifier[845,854] name="prototype"
```

## prints {"mode":"beautify"}: code

```
export function string_create() {
  return new StringSchema();
}
export class StringSchema extends BaseSchema {
  matches(regex, options) {
    let excludeEmptyString = false;
    let message;
    let name;

    if (options) {
      if (typeof options === "object") {
        ({ excludeEmptyString = false, message, name } = options);
      } else {
        message = options;
      }
    }

    return this.test({
      name: name || "matches",
      message: message || string.matches,
      params: {
        regex: regex,
      },
      test: (value) => isAbsent(value) || value === "" && excludeEmptyString ||
        value.search(regex) !== -1,
    });
  }
}
string_create.prototype = StringSchema.prototype;
```

## prints {"mode":"minify"}: code

```
export function string_create(){return new StringSchema}export class StringSchema extends BaseSchema{matches(regex,options){let excludeEmptyString=false;let message;let name;if(options){if(typeof options==="object"){({excludeEmptyString=false,message,name}=options)}else{message=options}}return this.test({name:name||"matches",message:message||string.matches,params:{regex:regex},test:value=>isAbsent(value)||value===""&&excludeEmptyString||value.search(regex)!==-1})}}string_create.prototype=StringSchema.prototype;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export function string_create(){return new StringSchema}export class StringSchema extends BaseSchema{matches(e,t){let s=!1,a,r;return t&&(`object`==typeof t?({excludeEmptyString:s=!1,message:a,name:r}=t):a=t),this.test({name:r||`matches`,message:a||string.matches,params:{regex:e},test:t=>isAbsent(t)||t===``&&s||t.search(e)!==-1})}}string_create.prototype=StringSchema.prototype;
```

## prints {"mode":"copy"}: code

```
export function string_create() {
    return new StringSchema();
}
export class StringSchema extends BaseSchema {
    matches(regex, options) {
        let excludeEmptyString = false;
        let message;
        let name;

        if (options) {
            if (typeof options === "object") {
                ({ excludeEmptyString = false, message, name } = options);
            } else {
                message = options;
            }
        }

        return this.test({
            name: name || "matches",
            message: message || string.matches,
            params: {
                regex,
            },
            test: (value) =>
                isAbsent(value) ||
                (value === "" && excludeEmptyString) ||
                value.search(regex) !== -1,
        });
    }
}
string_create.prototype = StringSchema.prototype;

```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":{"toplevel":true}}: code

```
export function string_create(){return new StringSchema}export class StringSchema extends BaseSchema{matches(e,t){let s=!1,a,n;return t&&("object"==typeof t?({excludeEmptyString:s=!1,message:a,name:n}=t):a=t),this.test({name:n||"matches",message:a||string.matches,params:{regex:e},test:t=>isAbsent(t)||t===""&&s||t.search(e)!==-1})}}string_create.prototype=StringSchema.prototype;
```
