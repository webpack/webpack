## blanks: code

```
const any = value       ;
const twice = value                       ;
const satisfied = { a: 1 }                                 ;
const constant = [1, 2]         ;
const chained = value                                                   ;
(target       ) = 1;
target        = 2;
for (const key in object                           ) {}
const sum = a + b          ;
const compare = a < b           ;
const equal = a == b           ;
call(a       , b         );

```

## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] ;[24,25] const[26,31] name[32,37] =[38,39] name[40,45] ;[68,69] const[70,75] name[76,85] =[86,87] {[88,89] name[90,91] :[91,92] num[93,94] }[95,96] ;[129,130] const[131,136] name[137,145] =[146,147] [[148,149] num[149,150] ,[150,151] num[152,153] ][153,154] ;[163,164] const[165,170] name[171,178] =[179,180] name[181,186] ;[237,238] ([239,240] name[240,246] )[253,254] =[255,256] num[257,258] ;[258,259] name[260,266] =[274,275] num[276,277] ;[277,278] for[279,282] ([283,284] const[284,289] name[290,293] in[294,296] name[297,303] )[330,331] {[332,333] }[333,334] const[335,340] name[341,344] =[345,346] name[347,348] +/-[349,350] name[351,352] ;[362,363] const[364,369] name[370,377] =[378,379] name[380,381] </>/<=/>=[382,383] name[384,385] ;[396,397] const[398,403] name[404,409] =[410,411] name[412,413] ==/!=/===/!==[414,416] name[417,418] ;[429,430] name[431,435] ([435,436] name[436,437] ,[444,445] name[446,447] )[456,457] ;[457,458] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,9] name="any"
      init: Identifier[12,17] name="value"
  body[1]: VariableDeclaration[26,69] kind="const"
    declarations: VariableDeclarator[32,45]
      id: Identifier[32,37] name="twice"
      init: Identifier[40,45] name="value"
  body[2]: VariableDeclaration[70,130] kind="const"
    declarations: VariableDeclarator[76,96]
      id: Identifier[76,85] name="satisfied"
      init: ObjectExpression[88,96]
        properties: Property[90,94] kind="init"
          key: Identifier[90,91] name="a"
          value: Literal[93,94] value=1 raw="1"
  body[3]: VariableDeclaration[131,164] kind="const"
    declarations: VariableDeclarator[137,154]
      id: Identifier[137,145] name="constant"
      init: ArrayExpression[148,154]
        elements[0]: Literal[149,150] value=1 raw="1"
        elements[1]: Literal[152,153] value=2 raw="2"
  body[4]: VariableDeclaration[165,238] kind="const"
    declarations: VariableDeclarator[171,186]
      id: Identifier[171,178] name="chained"
      init: Identifier[181,186] name="value"
  body[5]: ExpressionStatement[239,259]
    expression: AssignmentExpression[239,258] operator="="
      left: Identifier[240,246] name="target"
      right: Literal[257,258] value=1 raw="1"
  body[6]: ExpressionStatement[260,278]
    expression: AssignmentExpression[260,277] operator="="
      left: Identifier[260,266] name="target"
      right: Literal[276,277] value=2 raw="2"
  body[7]: ForInStatement[279,334]
    left: VariableDeclaration[284,293] kind="const"
      declarations: VariableDeclarator[290,293]
        id: Identifier[290,293] name="key"
    right: Identifier[297,303] name="object"
    body: BlockStatement[332,334]
  body[8]: VariableDeclaration[335,363] kind="const"
    declarations: VariableDeclarator[341,352]
      id: Identifier[341,344] name="sum"
      init: BinaryExpression[347,352] operator="+"
        left: Identifier[347,348] name="a"
        right: Identifier[351,352] name="b"
  body[9]: VariableDeclaration[364,397] kind="const"
    declarations: VariableDeclarator[370,385]
      id: Identifier[370,377] name="compare"
      init: BinaryExpression[380,385] operator="<"
        left: Identifier[380,381] name="a"
        right: Identifier[384,385] name="b"
  body[10]: VariableDeclaration[398,430] kind="const"
    declarations: VariableDeclarator[404,418]
      id: Identifier[404,409] name="equal"
      init: BinaryExpression[412,418] operator="=="
        left: Identifier[412,413] name="a"
        right: Identifier[417,418] name="b"
  body[11]: ExpressionStatement[431,458]
    expression: CallExpression[431,457]
      callee: Identifier[431,435] name="call"
      arguments[0]: Identifier[436,437] name="a"
      arguments[1]: Identifier[446,447] name="b"
```

## prints {"mode":"beautify"}: code

```
const any = value;
const twice = value;
const satisfied = { a: 1 };
const constant = [1, 2];
const chained = value;
target = 1;
target = 2;
for (const key in object) {}
const sum = a + b;
const compare = a < b;
const equal = a == b;
call(a, b);
```

## prints {"mode":"minify"}: code

```
const any=value;const twice=value;const satisfied={a:1};const constant=[1,2];const chained=value;target=1;target=2;for(const key in object){}const sum=a+b;const compare=a<b;const equal=a==b;call(a,b);
```

## prints {"mode":"copy"}: code

```
const any = value       ;
const twice = value                       ;
const satisfied = { a: 1 }                                 ;
const constant = [1, 2]         ;
const chained = value                                                   ;
(target       ) = 1;
target        = 2;
for (const key in object                           ) {}
const sum = a + b          ;
const compare = a < b           ;
const equal = a == b           ;
call(a       , b         );

```

## writes TypeScript's nodes: tree

```
Program[0,459] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: Identifier[6,9] name="any"
      init: TSAsExpression[12,24]
        expression: Identifier[12,17] name="value"
        typeAnnotation: TSAnyKeyword[21,24]
  body[1]: VariableDeclaration[26,69] kind="const"
    declarations: VariableDeclarator[32,68]
      id: Identifier[32,37] name="twice"
      init: TSAsExpression[40,68]
        expression: TSAsExpression[40,56]
          expression: Identifier[40,45] name="value"
          typeAnnotation: TSUnknownKeyword[49,56]
        typeAnnotation: TSArrayType[60,68]
          elementType: TSStringKeyword[60,66]
  body[2]: VariableDeclaration[70,130] kind="const"
    declarations: VariableDeclarator[76,129]
      id: Identifier[76,85] name="satisfied"
      init: TSSatisfiesExpression[88,129]
        expression: ObjectExpression[88,96]
          properties: Property[90,94] kind="init"
            key: Identifier[90,91] name="a"
            value: Literal[93,94] value=1 raw="1"
        typeAnnotation: TSTypeReference[107,129]
          typeName: Identifier[107,113] name="Record"
          typeArguments: TSTypeParameterInstantiation[113,129]
            params[0]: TSStringKeyword[114,120]
            params[1]: TSNumberKeyword[122,128]
  body[3]: VariableDeclaration[131,164] kind="const"
    declarations: VariableDeclarator[137,163]
      id: Identifier[137,145] name="constant"
      init: TSAsExpression[148,163]
        expression: ArrayExpression[148,154]
          elements[0]: Literal[149,150] value=1 raw="1"
          elements[1]: Literal[152,153] value=2 raw="2"
        typeAnnotation: TSTypeReference[158,163]
          typeName: Identifier[158,163] name="const"
  body[4]: VariableDeclaration[165,238] kind="const"
    declarations: VariableDeclarator[171,237]
      id: Identifier[171,178] name="chained"
      init: TSSatisfiesExpression[181,237]
        expression: TSAsExpression[181,209]
          expression: TSAsExpression[181,197]
            expression: Identifier[181,186] name="value"
            typeAnnotation: TSUnknownKeyword[190,197]
          typeAnnotation: TSArrayType[201,209]
            elementType: TSStringKeyword[201,207]
        typeAnnotation: TSTypeOperator[220,237] operator="readonly"
          typeAnnotation: TSArrayType[229,237]
            elementType: TSStringKeyword[229,235]
  body[5]: ExpressionStatement[239,259]
    expression: AssignmentExpression[239,258] operator="="
      left: TSAsExpression[240,253]
        expression: Identifier[240,246] name="target"
        typeAnnotation: TSAnyKeyword[250,253]
      right: Literal[257,258] value=1 raw="1"
  body[6]: ExpressionStatement[260,278]
    expression: AssignmentExpression[260,277] operator="="
      left: TSAsExpression[260,273]
        expression: Identifier[260,266] name="target"
        typeAnnotation: TSAnyKeyword[270,273]
      right: Literal[276,277] value=2 raw="2"
  body[7]: ForInStatement[279,334]
    left: VariableDeclaration[284,293] kind="const"
      declarations: VariableDeclarator[290,293]
        id: Identifier[290,293] name="key"
    right: TSAsExpression[297,330]
      expression: Identifier[297,303] name="object"
      typeAnnotation: TSTypeReference[307,330]
        typeName: Identifier[307,313] name="Record"
        typeArguments: TSTypeParameterInstantiation[313,330]
          params[0]: TSStringKeyword[314,320]
          params[1]: TSUnknownKeyword[322,329]
    body: BlockStatement[332,334]
  body[8]: VariableDeclaration[335,363] kind="const"
    declarations: VariableDeclarator[341,362]
      id: Identifier[341,344] name="sum"
      init: TSAsExpression[347,362]
        expression: BinaryExpression[347,352] operator="+"
          left: Identifier[347,348] name="a"
          right: Identifier[351,352] name="b"
        typeAnnotation: TSNumberKeyword[356,362]
  body[9]: VariableDeclaration[364,397] kind="const"
    declarations: VariableDeclarator[370,396]
      id: Identifier[370,377] name="compare"
      init: TSAsExpression[380,396]
        expression: BinaryExpression[380,385] operator="<"
          left: Identifier[380,381] name="a"
          right: Identifier[384,385] name="b"
        typeAnnotation: TSBooleanKeyword[389,396]
  body[10]: VariableDeclaration[398,430] kind="const"
    declarations: VariableDeclarator[404,429]
      id: Identifier[404,409] name="equal"
      init: BinaryExpression[412,429] operator="=="
        left: Identifier[412,413] name="a"
        right: TSAsExpression[417,429]
          expression: Identifier[417,418] name="b"
          typeAnnotation: TSBooleanKeyword[422,429]
  body[11]: ExpressionStatement[431,458]
    expression: CallExpression[431,457]
      callee: Identifier[431,435] name="call"
      arguments[0]: TSAsExpression[436,444]
        expression: Identifier[436,437] name="a"
        typeAnnotation: TSAnyKeyword[441,444]
      arguments[1]: TSAsExpression[446,456]
        expression: Identifier[446,447] name="b"
        typeAnnotation: TSNeverKeyword[451,456]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const any = value as any;
const twice = value as unknown as string[];
const satisfied = { a: 1 } satisfies Record<string, number>;
const constant = [1, 2] as const;
const chained = value as unknown as string[] satisfies readonly string[];
(target as any) = 1;
(target as any) = 2;
for (const key in object as Record<string, unknown>) {}
const sum = (a + b) as number;
const compare = (a < b) as boolean;
const equal = a == (b as boolean);
call(a as any, b as never);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const any=value as any;const twice=value as unknown as string[];const satisfied={a:1}satisfies Record<string,number>;const constant=[1,2]as const;const chained=value as unknown as string[]satisfies readonly string[];(target as any)=1;(target as any)=2;for(const key in object as Record<string,unknown>){}const sum=(a+b)as number;const compare=(a<b)as boolean;const equal=a==(b as boolean);call(a as any,b as never);
```
