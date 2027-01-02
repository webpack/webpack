## tokenizes: tokens

```
comment[0,64|2,64|0,2]// var[65,68] name[69,78] =[79,80] num[81,82] ;[82,83] var[84,87] name[88,96] =[97,98] num[99,100] ;[100,101] var[102,105] name[106,110] =[111,112] string[113,116|114,115]="g" ;[116,117] var[118,121] name[122,128] =[129,130] string[131,157|132,156]="getOwnPropertyDescriptor" ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] name[171,178] [[178,179] name[179,183] +/-[184,185] string[186,190|187,189]="et" ][190,191] ([191,192] this[192,196] ,[196,197] string[198,209|199,208]="firstName" )[209,210] )[210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,231] [[231,232] name[232,238] ][238,239] ([239,240] this[240,244] ,[244,245] string[246,256|247,255]="lastName" )[256,257] .[257,258] name[258,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: VariableDeclaration[65,83] kind="var"
    declarations: VariableDeclarator[69,82]
      id: Identifier[69,78] name="firstName"
      init: Literal[81,82] value=1 raw="1"
  body[1]: VariableDeclaration[84,101] kind="var"
    declarations: VariableDeclarator[88,100]
      id: Identifier[88,96] name="lastName"
      init: Literal[99,100] value=2 raw="2"
  body[2]: VariableDeclaration[102,117] kind="var"
    declarations: VariableDeclarator[106,116]
      id: Identifier[106,110] name="part"
      init: Literal[113,116] value="g" raw="\"g\""
  body[3]: VariableDeclaration[118,158] kind="var"
    declarations: VariableDeclarator[122,157]
      id: Identifier[122,128] name="method"
      init: Literal[131,157] value="getOwnPropertyDescriptor" raw="\"getOwnPropertyDescriptor\""
  body[4]: ExpressionStatement[159,212]
    expression: CallExpression[159,211]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments: CallExpression[171,210]
        callee: MemberExpression[171,191] computed
          object: Identifier[171,178] name="Reflect"
          property: BinaryExpression[179,190] operator="+"
            left: Identifier[179,183] name="part"
            right: Literal[186,190] value="et" raw="\"et\""
        arguments[0]: ThisExpression[192,196]
        arguments[1]: Literal[198,209] value="firstName" raw="\"firstName\""
  body[5]: ExpressionStatement[213,265]
    expression: CallExpression[213,264]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: MemberExpression[225,263]
        object: CallExpression[225,257]
          callee: MemberExpression[225,239] computed
            object: Identifier[225,231] name="Object"
            property: Identifier[232,238] name="method"
          arguments[0]: ThisExpression[240,244]
          arguments[1]: Literal[246,256] value="lastName" raw="\"lastName\""
        property: Identifier[258,263] name="value"
```

## prints {"mode":"beautify"}: code

```
var firstName = 1;
var lastName = 2;
var part = "g";
var method = "getOwnPropertyDescriptor";
console.log(Reflect[part + "et"](this, "firstName"));
console.log(Object[method](this, "lastName").value);
```

## prints {"mode":"minify"}: code

```
var firstName=1;var lastName=2;var part="g";var method="getOwnPropertyDescriptor";console.log(Reflect[part+"et"](this,"firstName"));console.log(Object[method](this,"lastName").value);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
var firstName=1;var lastName=2;var part="g";var method="getOwnPropertyDescriptor";console.log(Reflect[part+"et"](this,"firstName"));console.log(Object[method](this,"lastName").value);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
var firstName=1,lastName=2,part="g",method="getOwnPropertyDescriptor";console.log(Reflect[part+"et"](this,"firstName")),console.log(Object[method](this,"lastName").value);
```

## prints {"mode":"copy"}: code

```
// A method no spelling names may read any global of the script.
var firstName = 1;
var lastName = 2;
var part = "g";
var method = "getOwnPropertyDescriptor";
console.log(Reflect[part + "et"](this, "firstName"));
console.log(Object[method](this, "lastName").value);

```
