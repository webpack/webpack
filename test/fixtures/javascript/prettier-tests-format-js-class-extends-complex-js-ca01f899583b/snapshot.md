## tokenizes: tokens

```
class[0,5] name[6,30] extends[31,38] name[39,48] ([48,49] name[49,58] ([58,59] name[59,68] ([68,69] name[69,78] ([78,79] name[79,88] ([88,89] name[89,98] ([98,99] name[99,108] ([108,109] name[109,118] ([118,119] )[119,120] )[120,121] )[121,122] )[122,123] )[123,124] )[124,125] )[125,126] )[126,127] {[128,129] }[129,130] class[132,137] name[138,162] extends[163,170] function[171,179] ([180,181] name[181,185] ,[185,186] name[187,192] ,[192,193] name[194,198] ,[198,199] name[200,205] )[205,206] {[207,208] this[211,215] .[215,216] name[216,220] =[221,222] name[223,227] ;[227,228] this[231,235] .[235,236] name[236,241] =[242,243] name[244,249] ;[249,250] this[253,257] .[257,258] name[258,262] =[263,264] name[265,269] ;[269,270] this[273,277] .[277,278] name[278,283] =[284,285] name[286,291] ;[291,292] }[293,294] {[295,296] }[296,297] class[299,304] name[305,329] extends[330,337] class[338,343] {[344,345] name[348,360] ([360,361] name[361,365] ,[365,366] name[367,372] ,[372,373] name[374,378] ,[378,379] name[380,385] )[385,386] {[387,388] this[393,397] .[397,398] name[398,402] =[403,404] name[405,409] ;[409,410] this[415,419] .[419,420] name[420,425] =[426,427] name[428,433] ;[433,434] this[439,443] .[443,444] name[444,448] =[449,450] name[451,455] ;[455,456] this[461,465] .[465,466] name[466,471] =[472,473] name[474,479] ;[479,480] }[483,484] }[485,486] {[487,488] }[488,489] end=490
```

## parses: tree

```
Program[0,490] sourceType="module"
  body[0]: ClassDeclaration[0,130]
    id: Identifier[6,30] name="loooooooooooooooooooong1"
    superClass: CallExpression[39,127]
      callee: Identifier[39,48] name="foooooooo"
      arguments: CallExpression[49,126]
        callee: Identifier[49,58] name="foooooooo"
        arguments: CallExpression[59,125]
          callee: Identifier[59,68] name="foooooooo"
          arguments: CallExpression[69,124]
            callee: Identifier[69,78] name="foooooooo"
            arguments: CallExpression[79,123]
              callee: Identifier[79,88] name="foooooooo"
              arguments: CallExpression[89,122]
                callee: Identifier[89,98] name="foooooooo"
                arguments: CallExpression[99,121]
                  callee: Identifier[99,108] name="foooooooo"
                  arguments: CallExpression[109,120]
                    callee: Identifier[109,118] name="foooooooo"
    body: ClassBody[128,130]
  body[1]: ClassDeclaration[132,297]
    id: Identifier[138,162] name="loooooooooooooooooooong2"
    superClass: FunctionExpression[171,294]
      params[0]: Identifier[181,185] name="make"
      params[1]: Identifier[187,192] name="model"
      params[2]: Identifier[194,198] name="year"
      params[3]: Identifier[200,205] name="owner"
      body: BlockStatement[207,294]
        body[0]: ExpressionStatement[211,228]
          expression: AssignmentExpression[211,227] operator="="
            left: MemberExpression[211,220]
              object: ThisExpression[211,215]
              property: Identifier[216,220] name="make"
            right: Identifier[223,227] name="make"
        body[1]: ExpressionStatement[231,250]
          expression: AssignmentExpression[231,249] operator="="
            left: MemberExpression[231,241]
              object: ThisExpression[231,235]
              property: Identifier[236,241] name="model"
            right: Identifier[244,249] name="model"
        body[2]: ExpressionStatement[253,270]
          expression: AssignmentExpression[253,269] operator="="
            left: MemberExpression[253,262]
              object: ThisExpression[253,257]
              property: Identifier[258,262] name="year"
            right: Identifier[265,269] name="year"
        body[3]: ExpressionStatement[273,292]
          expression: AssignmentExpression[273,291] operator="="
            left: MemberExpression[273,283]
              object: ThisExpression[273,277]
              property: Identifier[278,283] name="owner"
            right: Identifier[286,291] name="owner"
    body: ClassBody[295,297]
  body[2]: ClassDeclaration[299,489]
    id: Identifier[305,329] name="loooooooooooooooooooong3"
    superClass: ClassExpression[338,486]
      body: ClassBody[344,486]
        body: MethodDefinition[348,484] kind="method"
          key: Identifier[348,360] name="cconstructor"
          value: FunctionExpression[360,484]
            params[0]: Identifier[361,365] name="make"
            params[1]: Identifier[367,372] name="model"
            params[2]: Identifier[374,378] name="year"
            params[3]: Identifier[380,385] name="owner"
            body: BlockStatement[387,484]
              body[0]: ExpressionStatement[393,410]
                expression: AssignmentExpression[393,409] operator="="
                  left: MemberExpression[393,402]
                    object: ThisExpression[393,397]
                    property: Identifier[398,402] name="make"
                  right: Identifier[405,409] name="make"
              body[1]: ExpressionStatement[415,434]
                expression: AssignmentExpression[415,433] operator="="
                  left: MemberExpression[415,425]
                    object: ThisExpression[415,419]
                    property: Identifier[420,425] name="model"
                  right: Identifier[428,433] name="model"
              body[2]: ExpressionStatement[439,456]
                expression: AssignmentExpression[439,455] operator="="
                  left: MemberExpression[439,448]
                    object: ThisExpression[439,443]
                    property: Identifier[444,448] name="year"
                  right: Identifier[451,455] name="year"
              body[3]: ExpressionStatement[461,480]
                expression: AssignmentExpression[461,479] operator="="
                  left: MemberExpression[461,471]
                    object: ThisExpression[461,465]
                    property: Identifier[466,471] name="owner"
                  right: Identifier[474,479] name="owner"
    body: ClassBody[487,489]
```

## prints {"mode":"beautify"}: code

```
class loooooooooooooooooooong1 extends(
  foooooooo(
    foooooooo(
      foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo())))))
    )
  )
){}

class loooooooooooooooooooong2 extends function (make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner;
} {}

class loooooooooooooooooooong3 extends class {
  cconstructor(make, model, year, owner) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.owner = owner;
  }
} {}
```

## prints {"mode":"minify"}: code

```
class loooooooooooooooooooong1 extends(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo())))))))){}class loooooooooooooooooooong2 extends function(make,model,year,owner){this.make=make;this.model=model;this.year=year;this.owner=owner}{}class loooooooooooooooooooong3 extends class{cconstructor(make,model,year,owner){this.make=make;this.model=model;this.year=year;this.owner=owner}}{}
```

## prints {"mode":"copy"}: code

```
class loooooooooooooooooooong1 extends foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo(foooooooo()))))))) {}

class loooooooooooooooooooong2 extends function (make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner;
} {}

class loooooooooooooooooooong3 extends class {
  cconstructor(make, model, year, owner) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.owner = owner;
  }
} {}

```
