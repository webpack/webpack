## tokenizes: tokens

```
comment[0,66|2,66|0,2]// ([67,68] class[68,73] {[74,75] }[75,76] )[76,77] .[77,78] name[78,87] .[87,88] name[88,95] =[96,97] name[98,105] .[105,106] name[106,109] ([109,110] string[110,117|111,116]="value" )[117,118] ;[118,119] ([120,121] class[121,126] {[127,128] name[129,136] ([136,137] )[137,138] {[139,140] }[140,141] }[142,143] )[143,144] .[144,145] name[145,154] .[154,155] name[155,162] =[163,164] num[165,166] ;[166,167] name[168,175] .[175,176] name[176,179] ([179,180] string[180,186|181,185]="read" ,[186,187] ([188,189] ([189,190] class[190,195] {[196,197] }[197,198] )[198,199] .[199,200] name[200,209] .[209,210] name[210,215] =[216,217] num[218,219] )[219,220] )[220,221] ;[221,222] comment[223,289|225,289|223,225]// ([290,291] class[291,296] {[297,298] name[300,303] name[304,311] ([311,312] name[312,317] )[317,318] {[319,320] name[323,330] .[330,331] name[331,334] ([334,335] string[335,340|336,339]="set" ,[340,341] name[342,347] )[347,348] ;[348,349] }[351,352] }[353,354] )[354,355] .[355,356] name[356,365] .[365,366] name[366,373] =[374,375] num[376,377] ;[377,378] class[379,384] name[385,389] {[390,391] name[393,396] name[397,404] ([404,405] name[405,410] )[410,411] {[412,413] name[416,423] .[423,424] name[424,427] ([427,428] string[428,434|429,433]="base" ,[434,435] name[436,441] )[441,442] ;[442,443] }[445,446] }[447,448] ([449,450] class[450,455] extends[456,463] name[464,468] {[469,470] }[470,471] )[471,472] .[472,473] name[473,482] .[482,483] name[483,490] =[491,492] num[493,494] ;[494,495] ([496,497] class[497,502] {[503,504] [[506,507] string[507,516|508,515]="destroy" ][516,517] ([517,518] )[518,519] {[520,521] }[521,522] }[523,524] )[524,525] .[525,526] name[526,535] .[535,536] name[536,543] =[544,545] num[546,547] ;[547,548] ([549,550] class[550,555] {[556,557] name[559,566] ([566,567] )[567,568] {[569,570] name[573,580] .[580,581] name[581,584] ([584,585] string[585,593|586,592]="method" )[593,594] ;[594,595] }[597,598] }[599,600] )[600,601] .[601,602] name[602,611] .[611,612] name[612,619] =[620,621] name[622,629] .[629,630] name[630,633] ([633,634] string[634,646|635,645]="kept value" )[646,647] ;[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
  body[0]: ExpressionStatement[67,119]
    expression: AssignmentExpression[67,118] operator="="
      left: MemberExpression[67,95]
        object: MemberExpression[67,87]
          object: ClassExpression[68,76]
            body: ClassBody[74,76]
          property: Identifier[78,87] name="prototype"
        property: Identifier[88,95] name="destroy"
      right: CallExpression[98,118]
        callee: MemberExpression[98,109]
          object: Identifier[98,105] name="console"
          property: Identifier[106,109] name="log"
        arguments: Literal[110,117] value="value" raw="\"value\""
  body[1]: ExpressionStatement[120,167]
    expression: AssignmentExpression[120,166] operator="="
      left: MemberExpression[120,162]
        object: MemberExpression[120,154]
          object: ClassExpression[121,143]
            body: ClassBody[127,143]
              body: MethodDefinition[129,141] kind="method"
                key: Identifier[129,136] name="destroy"
                value: FunctionExpression[136,141]
                  body: BlockStatement[139,141]
          property: Identifier[145,154] name="prototype"
        property: Identifier[155,162] name="destroy"
      right: Literal[165,166] value=1 raw="1"
  body[2]: ExpressionStatement[168,222]
    expression: CallExpression[168,221]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments[0]: Literal[180,186] value="read" raw="\"read\""
      arguments[1]: AssignmentExpression[189,219] operator="="
        left: MemberExpression[189,215]
          object: MemberExpression[189,209]
            object: ClassExpression[190,198]
              body: ClassBody[196,198]
            property: Identifier[200,209] name="prototype"
          property: Identifier[210,215] name="other"
        right: Literal[218,219] value=2 raw="2"
  body[3]: ExpressionStatement[290,378]
    expression: AssignmentExpression[290,377] operator="="
      left: MemberExpression[290,373]
        object: MemberExpression[290,365]
          object: ClassExpression[291,354]
            body: ClassBody[297,354]
              body: MethodDefinition[300,352] kind="set"
                key: Identifier[304,311] name="destroy"
                value: FunctionExpression[311,352]
                  params: Identifier[312,317] name="value"
                  body: BlockStatement[319,352]
                    body: ExpressionStatement[323,349]
                      expression: CallExpression[323,348]
                        callee: MemberExpression[323,334]
                          object: Identifier[323,330] name="console"
                          property: Identifier[331,334] name="log"
                        arguments[0]: Literal[335,340] value="set" raw="\"set\""
                        arguments[1]: Identifier[342,347] name="value"
          property: Identifier[356,365] name="prototype"
        property: Identifier[366,373] name="destroy"
      right: Literal[376,377] value=3 raw="3"
  body[4]: ClassDeclaration[379,448]
    id: Identifier[385,389] name="Base"
    body: ClassBody[390,448]
      body: MethodDefinition[393,446] kind="set"
        key: Identifier[397,404] name="destroy"
        value: FunctionExpression[404,446]
          params: Identifier[405,410] name="value"
          body: BlockStatement[412,446]
            body: ExpressionStatement[416,443]
              expression: CallExpression[416,442]
                callee: MemberExpression[416,427]
                  object: Identifier[416,423] name="console"
                  property: Identifier[424,427] name="log"
                arguments[0]: Literal[428,434] value="base" raw="\"base\""
                arguments[1]: Identifier[436,441] name="value"
  body[5]: ExpressionStatement[449,495]
    expression: AssignmentExpression[449,494] operator="="
      left: MemberExpression[449,490]
        object: MemberExpression[449,482]
          object: ClassExpression[450,471]
            superClass: Identifier[464,468] name="Base"
            body: ClassBody[469,471]
          property: Identifier[473,482] name="prototype"
        property: Identifier[483,490] name="destroy"
      right: Literal[493,494] value=4 raw="4"
  body[6]: ExpressionStatement[496,548]
    expression: AssignmentExpression[496,547] operator="="
      left: MemberExpression[496,543]
        object: MemberExpression[496,535]
          object: ClassExpression[497,524]
            body: ClassBody[503,524]
              body: MethodDefinition[506,522] computed kind="method"
                key: Literal[507,516] value="destroy" raw="\"destroy\""
                value: FunctionExpression[517,522]
                  body: BlockStatement[520,522]
          property: Identifier[526,535] name="prototype"
        property: Identifier[536,543] name="destroy"
      right: Literal[546,547] value=5 raw="5"
  body[7]: ExpressionStatement[549,648]
    expression: AssignmentExpression[549,647] operator="="
      left: MemberExpression[549,619]
        object: MemberExpression[549,611]
          object: ClassExpression[550,600]
            body: ClassBody[556,600]
              body: MethodDefinition[559,598] kind="method"
                key: Identifier[559,566] name="destroy"
                value: FunctionExpression[566,598]
                  body: BlockStatement[569,598]
                    body: ExpressionStatement[573,595]
                      expression: CallExpression[573,594]
                        callee: MemberExpression[573,584]
                          object: Identifier[573,580] name="console"
                          property: Identifier[581,584] name="log"
                        arguments: Literal[585,593] value="method" raw="\"method\""
          property: Identifier[602,611] name="prototype"
        property: Identifier[612,619] name="destroy"
      right: CallExpression[622,647]
        callee: MemberExpression[622,633]
          object: Identifier[622,629] name="console"
          property: Identifier[630,633] name="log"
        arguments: Literal[634,646] value="kept value" raw="\"kept value\""
```

## prints {"mode":"beautify"}: code

```
(class {}).prototype.destroy = console.log("value");
(
  class {
    destroy() {}
  }
).prototype
  .destroy =
  1;
console.log("read", class {}.prototype.other = 2);
(
  class {
    set destroy(value) {
      console.log("set", value);
    }
  }
).prototype
  .destroy =
  3;
class Base {
  set destroy(value) {
    console.log("base", value);
  }
}
(class extends Base {}).prototype.destroy = 4;
(
  class {
    ["destroy"]() {}
  }
).prototype
  .destroy =
  5;
(
  class {
    destroy() {
      console.log("method");
    }
  }
).prototype
  .destroy =
  console.log("kept value");
```

## prints {"mode":"minify"}: code

```
(class{}).prototype.destroy=console.log("value");(class{destroy(){}}).prototype.destroy=1;console.log("read",class{}.prototype.other=2);(class{set destroy(value){console.log("set",value)}}).prototype.destroy=3;class Base{set destroy(value){console.log("base",value)}}(class extends Base{}).prototype.destroy=4;(class{["destroy"](){}}).prototype.destroy=5;(class{destroy(){console.log("method")}}).prototype.destroy=console.log("kept value");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("value"),console.log("read",class{}.prototype.other=2),class{set destroy(value){console.log("set",value)}}.prototype.destroy=3;class Base{set destroy(value){console.log("base",value)}}(class extends Base{}).prototype.destroy=4;(class{destroy(){}}).prototype.destroy=5;console.log("kept value");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("value"),console.log("read",class{}.prototype.other=2),class{set destroy(value){console.log("set",value)}}.prototype.destroy=3;class Base{set destroy(value){console.log("base",value)}}(class extends Base{}).prototype.destroy=4;(class{destroy(){}}).prototype.destroy=5;console.log("kept value");
```

## prints {"mode":"copy"}: code

```
// A store to a plain class's own `prototype` runs only its value.
(class {}).prototype.destroy = console.log("value");
(class { destroy() {} }).prototype.destroy = 1;
console.log("read", ((class {}).prototype.other = 2));
// An accessor, a superclass or a computed key may take the store.
(class {
	set destroy(value) {
		console.log("set", value);
	}
}).prototype.destroy = 3;
class Base {
	set destroy(value) {
		console.log("base", value);
	}
}
(class extends Base {}).prototype.destroy = 4;
(class {
	["destroy"]() {}
}).prototype.destroy = 5;
(class {
	destroy() {
		console.log("method");
	}
}).prototype.destroy = console.log("kept value");

```
