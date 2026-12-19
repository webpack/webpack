## tokenizes: tokens

```
comment[0,65|2,65|0,2]// class[66,71] name[72,79] {[80,81] }[81,82] name[83,90] .[90,91] name[91,102] =[103,104] string[105,114|106,113]="Several" ;[114,115] name[116,123] .[123,124] name[124,129] =[130,131] num[132,133] ;[133,134] class[135,140] name[141,144] {[145,146] }[146,147] name[148,151] .[151,152] name[152,163] =[164,165] string[166,171|167,170]="One" ;[171,172] comment[173,237|175,237|173,175]// class[238,243] name[244,249] {[250,251] }[251,252] name[253,258] .[258,259] name[259,270] =[271,272] string[273,280|274,279]="Local" ;[280,281] name[282,287] .[287,288] name[288,293] =[294,295] num[296,297] ;[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: ClassDeclaration[66,82]
    id: Identifier[72,79] name="Several"
    body: ClassBody[80,82]
  body[1]: ExpressionStatement[83,115]
    expression: AssignmentExpression[83,114] operator="="
      left: MemberExpression[83,102]
        object: Identifier[83,90] name="Several"
        property: Identifier[91,102] name="displayName"
      right: Literal[105,114] value="Several" raw="\"Several\""
  body[2]: ExpressionStatement[116,134]
    expression: AssignmentExpression[116,133] operator="="
      left: MemberExpression[116,129]
        object: Identifier[116,123] name="Several"
        property: Identifier[124,129] name="extra"
      right: Literal[132,133] value=2 raw="2"
  body[3]: ClassDeclaration[135,147]
    id: Identifier[141,144] name="One"
    body: ClassBody[145,147]
  body[4]: ExpressionStatement[148,172]
    expression: AssignmentExpression[148,171] operator="="
      left: MemberExpression[148,163]
        object: Identifier[148,151] name="One"
        property: Identifier[152,163] name="displayName"
      right: Literal[166,171] value="One" raw="\"One\""
  body[5]: ClassDeclaration[238,252]
    id: Identifier[244,249] name="Local"
    body: ClassBody[250,252]
  body[6]: ExpressionStatement[253,281]
    expression: AssignmentExpression[253,280] operator="="
      left: MemberExpression[253,270]
        object: Identifier[253,258] name="Local"
        property: Identifier[259,270] name="displayName"
      right: Literal[273,280] value="Local" raw="\"Local\""
  body[7]: ExpressionStatement[282,298]
    expression: AssignmentExpression[282,297] operator="="
      left: MemberExpression[282,293]
        object: Identifier[282,287] name="Local"
        property: Identifier[288,293] name="extra"
      right: Literal[296,297] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class Several {}
Several.displayName = "Several";
Several.extra = 2;
class One {}
One.displayName = "One";
class Local {}
Local.displayName = "Local";
Local.extra = 1;
```

## prints {"mode":"minify"}: code

```
class Several{}Several.displayName="Several";Several.extra=2;class One{}One.displayName="One";class Local{}Local.displayName="Local";Local.extra=1;
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":["Several","One"]},"mangle":false}: code

```
class Several{}Several.displayName="Several",Several.extra=2;class One{}One.displayName="One";
```

## prints {"mode":"copy"}: code

```
// A later script may read what a store on a retained class sets.
class Several {}
Several.displayName = "Several";
Several.extra = 2;
class One {}
One.displayName = "One";
// Nothing outside reads a class not retained, so its stores go.
class Local {}
Local.displayName = "Local";
Local.extra = 1;

```
